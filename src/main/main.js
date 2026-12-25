const path = require('path');
const fs = require('fs');
const {
  app,
  BrowserWindow,
  WebContentsView,
  ipcMain,
  session,
  shell,
  clipboard,
  dialog,
  Tray,
  Menu,
  globalShortcut,
  nativeImage
} = require('electron');
const { StudioStore } = require('./store');

const APP_NAME = 'Mariya Studio Photo Work';
const CHATGPT_URL = 'https://chatgpt.com/';
const CHATGPT_PARTITION = 'persist:mariya-chatgpt';
const CHROME_USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

const AUTH_HOSTS = [
  'chatgpt.com',
  'chat.openai.com',
  'openai.com',
  'auth.openai.com',
  'auth0.openai.com',
  'accounts.google.com',
  'accounts.youtube.com',
  'myaccount.google.com',
  'login.microsoftonline.com',
  'login.live.com',
  'appleid.apple.com',
  'challenges.cloudflare.com'
];

app.setName(APP_NAME);

let mainWindow = null;
let chatgptView = null;
let tray = null;
let store = null;
let isQuitting = false;
let currentBounds = { x: 280, y: 48, width: 800, height: 650 };
let isViewportVisible = true;
let currentZoomFactor = 1.0;

function isAuthUrl(rawUrl) {
  try {
    const parsed = new URL(rawUrl);
    return AUTH_HOSTS.some(
      (host) => parsed.hostname === host || parsed.hostname.endsWith(`.${host}`)
    );
  } catch (_err) {
    return false;
  }
}

function configureChatGPTSession() {
  const ses = session.fromPartition(CHATGPT_PARTITION);
  ses.setUserAgent(CHROME_USER_AGENT);

  ses.webRequest.onBeforeSendHeaders((details, callback) => {
    const headers = { ...details.requestHeaders };
    headers['User-Agent'] = CHROME_USER_AGENT;
    if (headers['Sec-CH-UA'] || headers['sec-ch-ua']) {
      delete headers['sec-ch-ua'];
      headers['Sec-CH-UA'] = '"Google Chrome";v="131", "Chromium";v="131", "Not_A Brand";v="24"';
    }
    if (headers['Sec-CH-UA-Platform'] || headers['sec-ch-ua-platform']) {
      delete headers['sec-ch-ua-platform'];
      headers['Sec-CH-UA-Platform'] = '"Windows"';
    }
    callback({ requestHeaders: headers });
  });

  // Allow clipboard/media permissions inside ChatGPT for pasting photos & voice
  ses.setPermissionRequestHandler((_webContents, permission, callback) => {
    const allowed = ['clipboard-read', 'clipboard-sanitized-write', 'media', 'notifications'];
    callback(allowed.includes(permission));
  });

  return ses;
}

function sendToRenderer(channel, payload) {
  if (mainWindow && !mainWindow.isDestroyed() && mainWindow.webContents) {
    mainWindow.webContents.send(channel, payload);
  }
}

function updateChatGPTBounds() {
  if (!chatgptView || !mainWindow || mainWindow.isDestroyed()) return;
  if (!isViewportVisible) {
    chatgptView.setBounds({ x: 0, y: 0, width: 0, height: 0 });
    return;
  }
  const b = {
    x: Math.max(0, Math.round(currentBounds.x)),
    y: Math.max(0, Math.round(currentBounds.y)),
    width: Math.max(0, Math.round(currentBounds.width)),
    height: Math.max(0, Math.round(currentBounds.height))
  };
  chatgptView.setBounds(b);
}

function createChatGPTView() {
  const ses = configureChatGPTSession();

  chatgptView = new WebContentsView({
    webPreferences: {
      preload: path.join(__dirname, '../preload/chatgpt-preload.js'),
      partition: CHATGPT_PARTITION,
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
      spellcheck: true
    }
  });

  chatgptView.webContents.setUserAgent(CHROME_USER_AGENT);
  mainWindow.contentView.addChildView(chatgptView);
  updateChatGPTBounds();

  // Handle OAuth login popups inside a shared-session child window; open external links in default browser
  chatgptView.webContents.setWindowOpenHandler(({ url }) => {
    if (isAuthUrl(url)) {
      return {
        action: 'allow',
        overrideBrowserWindowOptions: {
          parent: mainWindow,
          width: 520,
          height: 700,
          autoHideMenuBar: true,
          backgroundColor: '#141413',
          title: `Sign in — ${APP_NAME}`,
          icon: path.join(__dirname, '../../assets/icon.png'),
          webPreferences: {
            partition: CHATGPT_PARTITION,
            contextIsolation: true,
            nodeIntegration: false
          }
        }
      };
    }
    shell.openExternal(url);
    return { action: 'deny' };
  });

  chatgptView.webContents.on('did-create-window', (childWin) => {
    childWin.webContents.setUserAgent(CHROME_USER_AGENT);
    childWin.webContents.on('did-navigate', (_e, navUrl) => {
      if (navUrl.startsWith('https://chatgpt.com') && !navUrl.includes('/auth/')) {
        if (!childWin.isDestroyed()) childWin.close();
        chatgptView.webContents.reload();
      }
    });
  });

  // Right-click context menu inside ChatGPT (Copy, Paste, Reload)
  chatgptView.webContents.on('context-menu', (_event, params) => {
    const template = [];
    if (params.selectionText) {
      template.push({ role: 'copy', label: 'Copy' });
    }
    if (params.isEditable) {
      template.push({ role: 'cut', label: 'Cut' });
      template.push({ role: 'paste', label: 'Paste' });
      template.push({ type: 'separator' });
      template.push({ role: 'selectAll', label: 'Select All' });
    }
    if (params.linkURL) {
      template.push({
        label: 'Open Link in Browser',
        click: () => shell.openExternal(params.linkURL)
      });
    }
    template.push(
      { type: 'separator' },
      { label: 'Reload ChatGPT', click: () => chatgptView.webContents.reload() }
    );
    Menu.buildFromTemplate(template).popup({ window: mainWindow });
  });

  const emitNavStatus = (extra = {}) => {
    if (!chatgptView) return;
    const wc = chatgptView.webContents;
    sendToRenderer('chatgpt:status', {
      url: wc.getURL(),
      title: wc.getTitle(),
      canGoBack: wc.navigationHistory.canGoBack(),
      canGoForward: wc.navigationHistory.canGoForward(),
      isLoading: wc.isLoading(),
      ...extra
    });
  };

  chatgptView.webContents.on('did-start-loading', () => emitNavStatus({ isLoading: true, loadError: null }));
  chatgptView.webContents.on('did-finish-load', () => emitNavStatus({ isLoading: false, loadError: null }));
  chatgptView.webContents.on('did-navigate', () => emitNavStatus());
  chatgptView.webContents.on('did-navigate-in-page', () => emitNavStatus());
  chatgptView.webContents.on('did-fail-load', (_e, errorCode, errorDescription, validatedURL, isMainFrame) => {
    if (!isMainFrame || errorCode === -3) return;
    emitNavStatus({
      isLoading: false,
      loadError: {
        code: errorCode,
        description: errorDescription,
        url: validatedURL
      }
    });
  });

  chatgptView.webContents.loadURL(CHATGPT_URL);
  return ses;
}

function createTray() {
  try {
    const iconPath = path.join(__dirname, '../../assets/icon-64.png');
    const icon = nativeImage.createFromPath(iconPath);
    tray = new Tray(icon.resize({ width: 16, height: 16 }));
    tray.setToolTip(APP_NAME);

    const contextMenu = Menu.buildFromTemplate([
      {
        label: `Open ${APP_NAME}`,
        click: () => {
          if (mainWindow) {
            mainWindow.show();
            mainWindow.focus();
          }
        }
      },
      {
        label: 'New ChatGPT Chat',
        click: () => {
          if (mainWindow) {
            mainWindow.show();
            mainWindow.focus();
          }
          if (chatgptView) chatgptView.webContents.send('bridge:click-new-chat');
        }
      },
      { type: 'separator' },
      {
        label: 'Quit',
        click: () => {
          isQuitting = true;
          app.quit();
        }
      }
    ]);

    tray.setContextMenu(contextMenu);
    tray.on('click', () => {
      if (!mainWindow) return;
      if (mainWindow.isVisible()) {
        mainWindow.focus();
      } else {
        mainWindow.show();
      }
    });
  } catch (err) {
    console.warn('[Tray] Skipping tray creation:', err.message);
  }
}

function createMainWindow() {
  const settings = store.getSettings();
  const bounds = settings.windowBounds || { width: 1400, height: 860 };

  mainWindow = new BrowserWindow({
    width: Math.max(1024, bounds.width || 1400),
    height: Math.max(660, bounds.height || 860),
    minWidth: 960,
    minHeight: 620,
    title: APP_NAME,
    icon: path.join(__dirname, '../../assets/icon.png'),
    frame: false,
    backgroundColor: settings.theme === 'light' ? '#F6F4EF' : '#141413',
    alwaysOnTop: Boolean(settings.alwaysOnTop),
    show: false,
    webPreferences: {
      preload: path.join(__dirname, '../preload/app-preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false
    }
  });

  mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
    createChatGPTView();
  });

  const emitWindowState = () => {
    if (!mainWindow || mainWindow.isDestroyed()) return;
    sendToRenderer('window:state', {
      isMaximized: mainWindow.isMaximized(),
      alwaysOnTop: mainWindow.isAlwaysOnTop()
    });
  };

  mainWindow.on('maximize', emitWindowState);
  mainWindow.on('unmaximize', emitWindowState);
  mainWindow.on('resize', () => {
    if (!mainWindow.isMaximized()) {
      const [width, height] = mainWindow.getSize();
      store.updateSettings({ windowBounds: { width, height } });
    }
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
    chatgptView = null;
  });
}

function registerIpcHandlers() {
  // Window controls
  ipcMain.handle('window:minimize', () => {
    if (mainWindow) mainWindow.minimize();
  });

  ipcMain.handle('window:maximize-toggle', () => {
    if (!mainWindow) return false;
    if (mainWindow.isMaximized()) {
      mainWindow.unmaximize();
    } else {
      mainWindow.maximize();
    }
    return mainWindow.isMaximized();
  });

  ipcMain.handle('window:close', () => {
    if (mainWindow) mainWindow.close();
  });

  ipcMain.handle('window:is-maximized', () => {
    return mainWindow ? mainWindow.isMaximized() : false;
  });

  ipcMain.handle('window:set-always-on-top', (_e, flag) => {
    const enabled = Boolean(flag);
    if (mainWindow) mainWindow.setAlwaysOnTop(enabled);
    store.updateSettings({ alwaysOnTop: enabled });
    return enabled;
  });

  // Viewport geometry sync
  ipcMain.on('viewport:set-bounds', (_e, bounds) => {
    if (!bounds) return;
    currentBounds = bounds;
    updateChatGPTBounds();
  });

  ipcMain.on('viewport:set-visible', (_e, visible) => {
    isViewportVisible = Boolean(visible);
    updateChatGPTBounds();
  });

  // Two-way ChatGPT Prompt Bridge
  ipcMain.handle('chatgpt:send-prompt', async (_e, payload) => {
    const promptText = String(payload?.prompt || '').trim();
    const category = String(payload?.category || 'General');
    const startNewChat = Boolean(payload?.newChat);

    if (!promptText) {
      return { ok: false, error: 'Empty prompt' };
    }

    const entry = store.addHistoryEntry({
      prompt: promptText,
      category,
      status: 'sending',
      chatUrl: chatgptView ? chatgptView.webContents.getURL() : CHATGPT_URL
    });
    sendToRenderer('store:history-updated', store.getAll().history);

    if (!chatgptView) {
      return { ok: false, entry, error: 'ChatGPT view not ready' };
    }

    const currentUrl = chatgptView.webContents.getURL() || '';
    if (startNewChat || !currentUrl.includes('chatgpt.com')) {
      const targetUrl = `${CHATGPT_URL}?q=${encodeURIComponent(promptText)}`;
      await chatgptView.webContents.loadURL(targetUrl);
      // Also notify preload bridge to watch for response on loaded page
      setTimeout(() => {
        if (chatgptView && !chatgptView.webContents.isDestroyed()) {
          chatgptView.webContents.send('bridge:inject-prompt', {
            entryId: entry.id,
            prompt: promptText
          });
        }
      }, 1400);
      return { ok: true, entry };
    }

    chatgptView.webContents.send('bridge:inject-prompt', {
      entryId: entry.id,
      prompt: promptText
    });

    return { ok: true, entry };
  });

  ipcMain.handle('chatgpt:new-chat', () => {
    if (!chatgptView) return;
    const url = chatgptView.webContents.getURL() || '';
    if (url.includes('chatgpt.com')) {
      chatgptView.webContents.send('bridge:click-new-chat');
    } else {
      chatgptView.webContents.loadURL(CHATGPT_URL);
    }
  });

  ipcMain.handle('chatgpt:reload', () => {
    if (chatgptView) chatgptView.webContents.reload();
  });

  ipcMain.handle('chatgpt:back', () => {
    if (chatgptView && chatgptView.webContents.navigationHistory.canGoBack()) {
      chatgptView.webContents.navigationHistory.goBack();
    }
  });

  ipcMain.handle('chatgpt:forward', () => {
    if (chatgptView && chatgptView.webContents.navigationHistory.canGoForward()) {
      chatgptView.webContents.navigationHistory.goForward();
    }
  });

  ipcMain.handle('chatgpt:open-login', () => {
    if (chatgptView) chatgptView.webContents.loadURL('https://chatgpt.com/auth/login');
  });

  ipcMain.handle('chatgpt:reset-session', async () => {
    const ses = session.fromPartition(CHATGPT_PARTITION);
    await ses.clearStorageData();
    if (chatgptView) {
      chatgptView.webContents.loadURL(CHATGPT_URL);
    }
    return { ok: true };
  });

  ipcMain.handle('chatgpt:set-zoom', (_e, delta) => {
    if (!chatgptView) return 1.0;
    if (delta === 0) {
      currentZoomFactor = 1.0;
    } else {
      currentZoomFactor = Math.min(1.5, Math.max(0.75, +(currentZoomFactor + delta).toFixed(2)));
    }
    chatgptView.webContents.setZoomFactor(currentZoomFactor);
    return currentZoomFactor;
  });

  ipcMain.handle('chatgpt:pull-latest', () => {
    if (chatgptView) {
      chatgptView.webContents.send('bridge:pull-latest');
      return { ok: true };
    }
    return { ok: false };
  });

  ipcMain.handle('chatgpt:focus', () => {
    if (chatgptView) chatgptView.webContents.focus();
  });

  // Bridge events coming back from ChatGPT WebContentsView
  ipcMain.on('bridge:state', (_e, state) => {
    sendToRenderer('bridge:state', state);
  });

  ipcMain.on('bridge:inject-result', (_e, result) => {
    if (!result.ok) {
      const updated = store.updateHistoryEntry(result.entryId, {
        status: 'needs_login',
        responseText:
          'Please sign in to your ChatGPT account in the center window first, then click "Resend" to send this prompt automatically.'
      });
      sendToRenderer('store:history-updated', store.getAll().history);
      sendToRenderer('chatgpt:response-complete', { entry: updated, failed: true, reason: result.reason });
    }
  });

  ipcMain.on('bridge:response-update', (_e, data) => {
    const updated = store.updateHistoryEntry(data.entryId, {
      status: 'streaming',
      responseText: data.text,
      responseHtml: data.html,
      chatUrl: data.chatUrl
    });
    sendToRenderer('chatgpt:response-update', { entry: updated, isGenerating: data.isGenerating });
  });

  ipcMain.on('bridge:response-complete', (_e, data) => {
    const updated = store.updateHistoryEntry(data.entryId, {
      status: data.text ? 'completed' : 'sent',
      responseText: data.text || 'Prompt sent to ChatGPT. View full reply in the ChatGPT workspace.',
      responseHtml: data.html || '',
      chatUrl: data.chatUrl
    });
    sendToRenderer('store:history-updated', store.getAll().history);
    sendToRenderer('chatgpt:response-complete', { entry: updated });
  });

  ipcMain.on('bridge:latest-pulled', (_e, data) => {
    if (!data.ok || !data.text) {
      sendToRenderer('studio:toast', { type: 'info', message: 'No ChatGPT response found on this page yet.' });
      return;
    }
    const entry = store.addHistoryEntry({
      prompt: data.prompt || 'Captured from ChatGPT conversation',
      category: 'Synced from ChatGPT',
      responseText: data.text,
      responseHtml: data.html,
      chatUrl: data.chatUrl,
      status: 'completed'
    });
    sendToRenderer('store:history-updated', store.getAll().history);
    sendToRenderer('chatgpt:response-complete', { entry, synced: true });
  });

  ipcMain.on('bridge:passive-response', (_e, data) => {
    if (!data.text) return;
    // Avoid duplicating if the top history item already has the exact same response
    const latest = store.getAll().history[0];
    if (latest && latest.responseText === data.text) return;

    const entry = store.addHistoryEntry({
      prompt: data.prompt || 'ChatGPT Conversation',
      category: 'Live ChatGPT',
      responseText: data.text,
      responseHtml: data.html,
      chatUrl: data.chatUrl,
      status: 'completed'
    });
    sendToRenderer('store:history-updated', store.getAll().history);
    sendToRenderer('chatgpt:response-complete', { entry, passive: true });
  });

  // Store & Studio utilities
  ipcMain.handle('store:get-all', () => store.getAll());
  ipcMain.handle('store:update-settings', (_e, partial) => store.updateSettings(partial));
  ipcMain.handle('store:delete-history', (_e, id) => store.deleteHistoryEntry(id));
  ipcMain.handle('store:clear-history', () => store.clearHistory());
  ipcMain.handle('store:add-template', (_e, tpl) => store.addCustomTemplate(tpl));
  ipcMain.handle('store:delete-template', (_e, id) => store.deleteCustomTemplate(id));

  ipcMain.handle('studio:copy-text', (_e, text) => {
    clipboard.writeText(String(text || ''));
    return { ok: true };
  });

  ipcMain.handle('studio:export-detail', async (_e, payload) => {
    const { prompt, responseText, category, timestamp } = payload || {};
    const safeDate = new Date(timestamp || Date.now()).toISOString().slice(0, 10);

    // Temporarily hide WebContentsView so native save dialog feels clean
    const prevVisible = isViewportVisible;
    isViewportVisible = false;
    updateChatGPTBounds();

    const { canceled, filePath } = await dialog.showSaveDialog(mainWindow, {
      title: `Save Studio Detail — ${APP_NAME}`,
      defaultPath: `Mariya-Studio-Detail-${safeDate}.txt`,
      filters: [
        { name: 'Text Document (*.txt)', extensions: ['txt'] },
        { name: 'Formatted HTML Report (*.html)', extensions: ['html'] },
        { name: 'Markdown Document (*.md)', extensions: ['md'] }
      ]
    });

    isViewportVisible = prevVisible;
    updateChatGPTBounds();

    if (canceled || !filePath) return { ok: false, canceled: true };

    const ext = path.extname(filePath).toLowerCase();
    let output = '';
    if (ext === '.html') {
      const esc = (s) =>
        String(s || '')
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;');
      output = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>${APP_NAME} — Studio Report</title>
<style>
  body { font-family: 'Segoe UI', system-ui, sans-serif; max-width: 820px; margin: 40px auto; padding: 0 24px; color: #1c1c1a; line-height: 1.65; }
  header { border-bottom: 2px solid #c99749; padding-bottom: 14px; margin-bottom: 24px; }
  h1 { margin: 0; font-size: 22px; color: #141413; }
  .meta { color: #6c6a64; font-size: 13px; margin-top: 4px; }
  .section-label { font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: #9c722c; font-weight: 700; margin-top: 22px; margin-bottom: 8px; }
  .prompt-box { background: #f5f2eb; border-left: 3px solid #c99749; padding: 14px 16px; border-radius: 6px; white-space: pre-wrap; }
  .response-box { background: #ffffff; border: 1px solid #e5e1d8; padding: 18px 20px; border-radius: 8px; white-space: pre-wrap; }
</style>
</head>
<body>
  <header>
    <h1>${APP_NAME}</h1>
    <div class="meta">Category: ${esc(category || 'General')} &bull; Saved: ${new Date(timestamp || Date.now()).toLocaleString()}</div>
  </header>
  <div class="section-label">Prompt Shared to ChatGPT</div>
  <div class="prompt-box">${esc(prompt)}</div>
  <div class="section-label">ChatGPT Studio Details</div>
  <div class="response-box">${esc(responseText)}</div>
</body>
</html>`;
    } else if (ext === '.md') {
      output = `# ${APP_NAME}\n\n- **Category:** ${category || 'General'}\n- **Date:** ${new Date(timestamp || Date.now()).toLocaleString()}\n\n## Prompt\n\n${prompt || ''}\n\n## ChatGPT Details\n\n${responseText || ''}\n`;
    } else {
      output = `${APP_NAME}\n${'='.repeat(APP_NAME.length)}\nCategory: ${category || 'General'}\nDate: ${new Date(timestamp || Date.now()).toLocaleString()}\n\n--- PROMPT ---\n${prompt || ''}\n\n--- CHATGPT DETAILS ---\n${responseText || ''}\n`;
    }

    fs.writeFileSync(filePath, output, 'utf-8');
    return { ok: true, filePath };
  });

  ipcMain.handle('studio:print-detail', async (_e, payload) => {
    const { prompt, responseText, category, timestamp } = payload || {};
    const esc = (s) =>
      String(s || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

    const printWin = new BrowserWindow({
      show: false,
      width: 800,
      height: 900,
      webPreferences: { contextIsolation: true, nodeIntegration: false }
    });

    const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>
      body{font-family:'Segoe UI',sans-serif;padding:32px;color:#141413;line-height:1.6}
      h1{font-size:20px;margin:0 0 4px;border-bottom:2px solid #c99749;padding-bottom:8px}
      .meta{font-size:12px;color:#666;margin-bottom:20px}
      h3{font-size:12px;text-transform:uppercase;color:#9c722c;margin:18px 0 6px}
      .box{white-space:pre-wrap;border:1px solid #ddd;padding:14px;border-radius:6px;background:#faf9f6}
    </style></head><body>
      <h1>${APP_NAME}</h1>
      <div class="meta">${esc(category || 'General')} &bull; ${new Date(timestamp || Date.now()).toLocaleString()}</div>
      <h3>Prompt</h3><div class="box">${esc(prompt)}</div>
      <h3>ChatGPT Details</h3><div class="box">${esc(responseText)}</div>
    </body></html>`;

    await printWin.loadURL(`data:text/html;charset=utf-8,${encodeURIComponent(html)}`);
    printWin.webContents.print({ silent: false, printBackground: true }, () => {
      if (!printWin.isDestroyed()) printWin.close();
    });
    return { ok: true };
  });

  ipcMain.handle('studio:open-external', (_e, url) => {
    if (typeof url === 'string' && /^https?:\/\//i.test(url)) {
      shell.openExternal(url);
    }
  });
}

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.show();
      mainWindow.focus();
    }
  });

  app.whenReady().then(() => {
    store = new StudioStore();
    registerIpcHandlers();
    createMainWindow();
    createTray();

    // Global shortcut Ctrl+Shift+M to focus Mariya Studio Photo Work from Photoshop/Lightroom
    try {
      globalShortcut.register('CommandOrControl+Shift+M', () => {
        if (!mainWindow) return;
        if (mainWindow.isMinimized()) mainWindow.restore();
        mainWindow.show();
        mainWindow.focus();
      });
    } catch (_err) {
      // Ignore if shortcut already bound
    }
  });

  app.on('will-quit', () => {
    globalShortcut.unregisterAll();
  });

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin' || isQuitting) {
      app.quit();
    }
  });
}

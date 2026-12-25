const { ipcRenderer } = require('electron');

// Isolated preload bridge inside ChatGPT WebContentsView.
// Never exposes Node/Electron APIs to the ChatGPT web page.

let activeWatchTimer = null;
let lastPassiveSignature = '';

function findComposer() {
  const selectors = [
    '#prompt-textarea',
    'div.ProseMirror[contenteditable="true"]',
    'textarea[data-id="root"]',
    'form textarea',
    'main [contenteditable="true"]'
  ];
  for (const sel of selectors) {
    const el = document.querySelector(sel);
    if (el && el.offsetParent !== null) {
      return el;
    }
  }
  return document.querySelector('#prompt-textarea') || document.querySelector('textarea');
}

function findSendButton() {
  const selectors = [
    'button[data-testid="send-button"]',
    'button[aria-label*="Send prompt"]',
    'button[aria-label*="Send message"]',
    'button[aria-label="Send"]',
    'form button[type="submit"]'
  ];
  for (const sel of selectors) {
    const btn = document.querySelector(sel);
    if (btn && !btn.disabled && btn.getAttribute('aria-disabled') !== 'true') {
      return btn;
    }
  }
  return null;
}

function isStopButtonVisible() {
  return Boolean(
    document.querySelector('button[data-testid="stop-button"]') ||
    document.querySelector('button[aria-label*="Stop generating"]') ||
    document.querySelector('button[aria-label*="Stop streaming"]')
  );
}

function getAssistantMessages() {
  const primary = Array.from(document.querySelectorAll('[data-message-author-role="assistant"]'));
  if (primary.length > 0) return primary;

  const articles = Array.from(document.querySelectorAll('article[data-testid^="conversation-turn"]'));
  return articles.filter((art) => !art.querySelector('[data-message-author-role="user"]'));
}

function extractMessageContent(node) {
  if (!node) return { text: '', html: '' };
  const markdownEl =
    node.querySelector('.markdown') ||
    node.querySelector('[class*="markdown"]') ||
    node;

  const text = (markdownEl.innerText || markdownEl.textContent || '').trim();

  // Build safe clean HTML copy without scripts or interactive buttons
  const clone = markdownEl.cloneNode(true);
  clone.querySelectorAll('script, style, button, svg[class*="icon"], textarea, input').forEach((el) => el.remove());
  const html = clone.innerHTML.trim();

  return { text, html };
}

function detectPageState() {
  const url = window.location.href || '';
  const composer = findComposer();
  const hasLoginGate =
    url.includes('/auth/login') ||
    url.includes('auth.openai.com') ||
    url.includes('auth0.openai.com') ||
    Boolean(document.querySelector('button[data-testid="login-button"]'));

  const isLoggedIn = Boolean(composer) && !url.includes('auth.openai.com');
  const isGenerating = isStopButtonVisible();

  return {
    url,
    title: document.title || 'ChatGPT',
    hasComposer: Boolean(composer),
    hasLoginGate,
    isLoggedIn,
    isGenerating,
    assistantCount: getAssistantMessages().length
  };
}

function setComposerText(composer, text) {
  composer.focus();

  if (composer.tagName === 'TEXTAREA' || composer.tagName === 'INPUT') {
    const proto = composer.tagName === 'TEXTAREA'
      ? window.HTMLTextAreaElement.prototype
      : window.HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(proto, 'value')?.set;
    if (setter) {
      setter.call(composer, text);
    } else {
      composer.value = text;
    }
    composer.dispatchEvent(new Event('input', { bubbles: true }));
    composer.dispatchEvent(new Event('change', { bubbles: true }));
    return true;
  }

  // ProseMirror / contenteditable div used by modern ChatGPT
  try {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(composer);
    selection.removeAllRanges();
    selection.addRange(range);

    const inserted = document.execCommand('insertText', false, text);
    const currentText = (composer.innerText || composer.textContent || '').trim();
    if (inserted && currentText.length > 0) {
      composer.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText', data: text }));
      return true;
    }
  } catch (_err) {
    // Fall through to structured paragraph insertion
  }

  // Fallback: populate <p> children safely using textContent
  composer.textContent = '';
  const lines = text.split('\n');
  lines.forEach((line) => {
    const p = document.createElement('p');
    if (line.length === 0) {
      p.appendChild(document.createElement('br'));
    } else {
      p.textContent = line;
    }
    composer.appendChild(p);
  });
  composer.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText', data: text }));
  composer.dispatchEvent(new Event('change', { bubbles: true }));
  return true;
}

function waitForComposer(timeoutMs = 7000) {
  return new Promise((resolve) => {
    const existing = findComposer();
    if (existing) return resolve(existing);

    const start = Date.now();
    const interval = setInterval(() => {
      const found = findComposer();
      if (found) {
        clearInterval(interval);
        resolve(found);
      } else if (Date.now() - start > timeoutMs) {
        clearInterval(interval);
        resolve(null);
      }
    }, 200);
  });
}

function startResponseWatcher(entryId, baselineCount, baselineLastText) {
  if (activeWatchTimer) {
    clearInterval(activeWatchTimer);
    activeWatchTimer = null;
  }

  const startedAt = Date.now();
  let lastSeenText = '';
  let lastChangeAt = Date.now();
  let responseStarted = false;

  activeWatchTimer = setInterval(() => {
    const messages = getAssistantMessages();
    const generating = isStopButtonVisible();

    let targetNode = null;
    if (messages.length > baselineCount) {
      targetNode = messages[messages.length - 1];
    } else if (messages.length > 0) {
      const candidate = messages[messages.length - 1];
      const { text } = extractMessageContent(candidate);
      if (text && text !== baselineLastText) {
        targetNode = candidate;
      }
    }

    if (targetNode) {
      const content = extractMessageContent(targetNode);
      if (content.text && content.text !== lastSeenText) {
        responseStarted = true;
        lastSeenText = content.text;
        lastChangeAt = Date.now();
        ipcRenderer.send('bridge:response-update', {
          entryId,
          text: content.text,
          html: content.html,
          chatUrl: window.location.href,
          isGenerating: generating
        });
      }
    }

    const elapsed = Date.now() - startedAt;
    const quietMs = Date.now() - lastChangeAt;

    // Complete when generation has finished and output stabilized
    if (responseStarted && !generating && quietMs >= 1100) {
      const finalNode = getAssistantMessages().slice(-1)[0];
      const finalContent = extractMessageContent(finalNode);
      clearInterval(activeWatchTimer);
      activeWatchTimer = null;
      ipcRenderer.send('bridge:response-complete', {
        entryId,
        text: finalContent.text || lastSeenText,
        html: finalContent.html || '',
        chatUrl: window.location.href
      });
      return;
    }

    // Safety timeout after 3 minutes
    if (elapsed > 180000) {
      clearInterval(activeWatchTimer);
      activeWatchTimer = null;
      ipcRenderer.send('bridge:response-complete', {
        entryId,
        text: lastSeenText,
        html: '',
        chatUrl: window.location.href,
        timedOut: !responseStarted
      });
    }
  }, 260);
}

ipcRenderer.on('bridge:inject-prompt', async (_event, payload) => {
  const { entryId, prompt } = payload;
  try {
    const composer = await waitForComposer(7500);
    if (!composer) {
      ipcRenderer.send('bridge:inject-result', {
        entryId,
        ok: false,
        reason: 'composer_not_found'
      });
      return;
    }

    const existingMessages = getAssistantMessages();
    const baselineCount = existingMessages.length;
    const baselineLastText = existingMessages.length
      ? extractMessageContent(existingMessages[existingMessages.length - 1]).text
      : '';

    setComposerText(composer, prompt);

    // Wait briefly for ChatGPT's React state to enable the send button
    let clicked = false;
    for (let attempt = 0; attempt < 12; attempt++) {
      await new Promise((r) => setTimeout(r, 120));
      const sendBtn = findSendButton();
      if (sendBtn) {
        sendBtn.click();
        clicked = true;
        break;
      }
    }

    if (!clicked) {
      composer.focus();
      composer.dispatchEvent(
        new KeyboardEvent('keydown', {
          key: 'Enter',
          code: 'Enter',
          keyCode: 13,
          which: 13,
          bubbles: true,
          cancelable: true
        })
      );
    }

    ipcRenderer.send('bridge:inject-result', { entryId, ok: true });
    startResponseWatcher(entryId, baselineCount, baselineLastText);
  } catch (err) {
    ipcRenderer.send('bridge:inject-result', {
      entryId,
      ok: false,
      reason: err.message
    });
  }
});

ipcRenderer.on('bridge:pull-latest', () => {
  const messages = getAssistantMessages();
  if (messages.length === 0) {
    ipcRenderer.send('bridge:latest-pulled', { ok: false });
    return;
  }
  const lastAssistant = messages[messages.length - 1];
  const content = extractMessageContent(lastAssistant);

  // Also grab preceding user prompt if available
  const userMessages = Array.from(document.querySelectorAll('[data-message-author-role="user"]'));
  const lastUserText = userMessages.length
    ? (userMessages[userMessages.length - 1].innerText || '').trim()
    : '';

  ipcRenderer.send('bridge:latest-pulled', {
    ok: Boolean(content.text),
    prompt: lastUserText,
    text: content.text,
    html: content.html,
    chatUrl: window.location.href
  });
});

ipcRenderer.on('bridge:click-new-chat', () => {
  const newChatBtn =
    document.querySelector('a[data-testid="create-new-chat-button"]') ||
    document.querySelector('button[data-testid="create-new-chat-button"]') ||
    document.querySelector('a[href="/"]');
  if (newChatBtn) {
    newChatBtn.click();
  } else {
    window.location.href = 'https://chatgpt.com/';
  }
});

// Periodically publish ChatGPT state & detect direct chats passively
function emitState() {
  try {
    const state = detectPageState();
    ipcRenderer.send('bridge:state', state);

    // Passive sync: if user typed directly inside ChatGPT and a finished reply arrived
    if (!activeWatchTimer && !state.isGenerating && state.assistantCount > 0) {
      const messages = getAssistantMessages();
      const lastNode = messages[messages.length - 1];
      const content = extractMessageContent(lastNode);
      const sig = `${window.location.href}|${messages.length}|${content.text.slice(0, 120)}|${content.text.length}`;
      if (content.text && sig !== lastPassiveSignature) {
        lastPassiveSignature = sig;
        const userMessages = Array.from(document.querySelectorAll('[data-message-author-role="user"]'));
        const lastUserText = userMessages.length
          ? (userMessages[userMessages.length - 1].innerText || '').trim()
          : '';
        ipcRenderer.send('bridge:passive-response', {
          prompt: lastUserText,
          text: content.text,
          html: content.html,
          chatUrl: window.location.href
        });
      }
    }
  } catch (_err) {
    // Ignore transient DOM states during page navigation
  }
}

window.addEventListener('DOMContentLoaded', () => {
  emitState();
  setInterval(emitState, 1500);
});

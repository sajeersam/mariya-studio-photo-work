(() => {
  const I18N = {
    en: {
      statusConnecting: 'Connecting to ChatGPT...',
      statusReady: 'ChatGPT Ready',
      statusLogin: 'Sign in to ChatGPT',
      statusGenerating: 'ChatGPT is replying...',
      statusOffline: 'Connection issue',
      newChat: 'New Chat',
      signIn: 'ChatGPT Login',
      tabPresets: 'Studio Tools',
      tabHistory: 'History',
      searchPresets: 'Search photo work tools...',
      searchHistory: 'Filter saved details...',
      add: 'Add',
      clear: 'Clear',
      loadingChatGPT: 'Opening your live ChatGPT workspace. Sign in once with your ChatGPT account to stay logged in.',
      offlineTitle: 'Unable to reach ChatGPT',
      retry: 'Retry Connection',
      composerHeading: 'Share Prompt to ChatGPT',
      startNewChat: 'Start in new chat',
      promptPlaceholder: 'Type your photo work details, questions, or instructions to share with ChatGPT...',
      sendToChatGPT: 'Send to ChatGPT',
      detailsTitle: 'ChatGPT Details',
      detailsSub: 'Live output from Mariya Studio Plugin',
      syncBtn: 'Sync',
      noDetailsTitle: 'Ready for your studio prompt',
      noDetailsSub: "Type anything in the box below or pick a Studio Tool on the left. ChatGPT's full details will appear right here for copying, saving, or printing.",
      responseLabel: 'ChatGPT Output',
      copy: 'Copy',
      save: 'Save',
      print: 'Print',
      addPresetTitle: 'New Studio Photo Work Preset',
      presetTitleLabel: 'Preset Name',
      presetCatLabel: 'Category',
      presetPromptLabel: 'Prompt Instruction',
      cancel: 'Cancel',
      savePreset: 'Save Preset',
      settingsTitle: 'Settings — Mariya Studio Photo Work',
      settingLang: 'Interface Language',
      settingLangDesc: 'Switch between English and Malayalam (മലയാളം)',
      settingDetails: 'Auto-open Details Panel',
      settingDetailsDesc: 'Automatically show captured ChatGPT response panel on send',
      settingShortcut: 'Quick Summon Shortcut',
      settingShortcutDesc: 'Bring Mariya Studio Photo Work to front from Photoshop',
      settingAccount: 'ChatGPT Account Session',
      settingAccountDesc: 'Sign out and clear saved ChatGPT cookies to switch accounts',
      signOut: 'Sign Out',
      done: 'Done',
      emptyHistoryTitle: 'No saved prompts yet',
      emptyHistorySub: 'Prompts you send to ChatGPT and their responses will be saved here automatically.',
      copiedToast: 'Copied details to clipboard',
      savedToast: 'Saved studio detail file',
      sentToast: 'Shared prompt to ChatGPT',
      syncedToast: 'Synced latest reply from ChatGPT',
      statusSending: 'Sending...',
      statusStreaming: 'Receiving live...',
      statusCompleted: 'Completed',
      statusNeedsLogin: 'Login Required'
    },
    ml: {
      statusConnecting: 'ChatGPT-ലേക്ക് കണക്ട് ചെയ്യുന്നു...',
      statusReady: 'ChatGPT തയ്യാറാണ്',
      statusLogin: 'ChatGPT ലോഗിൻ ചെയ്യുക',
      statusGenerating: 'ChatGPT മറുപടി നൽകുന്നു...',
      statusOffline: 'കണക്ഷൻ തടസ്സം',
      newChat: 'പുതിയ ചാറ്റ്',
      signIn: 'ChatGPT ലോഗിൻ',
      tabPresets: 'സ്റ്റുഡിയോ ടൂൾസ്',
      tabHistory: 'ഹിസ്റ്ററി',
      searchPresets: 'ഫോട്ടോ വർക്ക് ടൂൾസ് തിരയുക...',
      searchHistory: 'സേവ് ചെയ്ത വിവരങ്ങൾ തിരയുക...',
      add: 'ചേർക്കുക',
      clear: 'മായ്ക്കുക',
      loadingChatGPT: 'നിങ്ങളുടെ ChatGPT തുറക്കുന്നു. ഒരിക്കൽ ലോഗിൻ ചെയ്താൽ തുടർന്നും ഉപയോഗിക്കാം.',
      offlineTitle: 'ChatGPT ലഭ്യമാകുന്നില്ല',
      retry: 'വീണ്ടും ശ്രമിക്കുക',
      composerHeading: 'ChatGPT-ലേക്ക് അയയ്ക്കുക',
      startNewChat: 'പുതിയ ചാറ്റിൽ അയയ്ക്കുക',
      promptPlaceholder: 'ഇവിടെ ടൈപ്പ് ചെയ്യുന്ന കാര്യങ്ങൾ എല്ലാം ChatGPT-ലേക്ക് അയച്ച് അതിന്റെ വിവരങ്ങൾ ഇവിടെ കാണാം...',
      sendToChatGPT: 'ChatGPT-ലേക്ക് അയയ്ക്കുക',
      detailsTitle: 'ChatGPT വിവരങ്ങൾ',
      detailsSub: 'മരിയ സ്റ്റുഡിയോ പ്ലഗ്ഗിൻ ഔട്ട്പുട്ട്',
      syncBtn: 'സിങ്ക്',
      noDetailsTitle: 'നിങ്ങളുടെ പ്രോംപ്റ്റിനായി തയ്യാർ',
      noDetailsSub: 'താഴെ കാണുന്ന ബോക്സിൽ ടൈപ്പ് ചെയ്ത് അയയ്ക്കുക അല്ലെങ്കിൽ ഇടതുവശത്തെ സ്റ്റുഡിയോ ടൂൾസ് തിരഞ്ഞെടുക്കുക. ChatGPT മറുപടി ഇവിടെ കാണാം.',
      responseLabel: 'ChatGPT മറുപടി',
      copy: 'കോപ്പി',
      save: 'സേവ്',
      print: 'പ്രിന്റ്',
      addPresetTitle: 'പുതിയ സ്റ്റുഡിയോ പ്രീസെറ്റ് ചേർക്കുക',
      presetTitleLabel: 'പ്രീസെറ്റ് പേര്',
      presetCatLabel: 'വിഭാഗം',
      presetPromptLabel: 'നിർദ്ദേശം (Prompt)',
      cancel: 'റദ്ദാക്കുക',
      savePreset: 'സേവ് ചെയ്യുക',
      settingsTitle: 'സെറ്റിംഗ്സ് — മരിയ സ്റ്റുഡിയോ ഫോട്ടോ വർക്ക്',
      settingLang: 'ഭാഷ (Language)',
      settingLangDesc: 'ഇംഗ്ലീഷ് / മലയാളം തിരഞ്ഞെടുക്കുക',
      settingDetails: 'വിവരങ്ങളുടെ പാനൽ തനിയെ തുറക്കുക',
      settingDetailsDesc: 'അയയ്ക്കുമ്പോൾ വലതുവശത്തെ ഡീറ്റെയിൽസ് പാനൽ തുറക്കുക',
      settingShortcut: 'ക്വിക്ക് ഷോർട്ട്കട്ട്',
      settingShortcutDesc: 'ഫോട്ടോഷോപ്പിൽ നിന്ന് വേഗം ആപ്പ് തുറക്കാൻ',
      settingAccount: 'ChatGPT അക്കൗണ്ട്',
      settingAccountDesc: 'മറ്റൊരു ChatGPT അക്കൗണ്ടിൽ ലോഗിൻ ചെയ്യാൻ സൈൻ ഔട്ട് ചെയ്യുക',
      signOut: 'സൈൻ ഔട്ട്',
      done: 'ശരി',
      emptyHistoryTitle: 'ഹിസ്റ്ററി ഒന്നും ഇല്ല',
      emptyHistorySub: 'നിങ്ങൾ ChatGPT-ലേക്ക് അയയ്ക്കുന്ന വിവരങ്ങളും മറുപടികളും ഇവിടെ സേവ് ചെയ്യപ്പെടും.',
      copiedToast: 'വിവരങ്ങൾ കോപ്പി ചെയ്തു',
      savedToast: 'ഫയൽ സേവ് ചെയ്തു',
      sentToast: 'ChatGPT-ലേക്ക് അയച്ചു',
      syncedToast: 'ChatGPT മറുപടി അപ്ഡേറ്റ് ചെയ്തു',
      statusSending: 'അയയ്ക്കുന്നു...',
      statusStreaming: 'മറുപടി വരുന്നു...',
      statusCompleted: 'പൂർത്തിയായി',
      statusNeedsLogin: 'ലോഗിൻ ആവശ്യമാണ്'
    }
  };

  // Fallback preview bridge if opened outside Electron for design inspection
  const isElectron = Boolean(window.mariyaStudio);
  const api = window.mariyaStudio || createPreviewStub();

  const state = {
    settings: {
      language: 'en',
      theme: 'dark',
      alwaysOnTop: false,
      autoOpenDetails: true,
      sidebarOpen: true,
      detailsOpen: true
    },
    defaultTemplates: [],
    customTemplates: [],
    history: [],
    selectedEntryId: null,
    activeCategory: 'General',
    bridgeState: { isLoggedIn: false, isGenerating: false },
    openModals: new Set()
  };

  // DOM References
  const el = {
    statusDot: document.getElementById('status-dot'),
    statusText: document.getElementById('status-text'),
    btnBack: document.getElementById('btn-back'),
    btnForward: document.getElementById('btn-forward'),
    btnReload: document.getElementById('btn-reload'),
    btnNewChat: document.getElementById('btn-new-chat'),
    btnLogin: document.getElementById('btn-login'),
    btnZoomOut: document.getElementById('btn-zoom-out'),
    btnZoomReset: document.getElementById('btn-zoom-reset'),
    btnZoomIn: document.getElementById('btn-zoom-in'),
    zoomLabel: document.getElementById('zoom-label'),
    btnToggleSidebar: document.getElementById('btn-toggle-sidebar'),
    btnToggleDetails: document.getElementById('btn-toggle-details'),
    btnPin: document.getElementById('btn-pin'),
    btnLang: document.getElementById('btn-lang'),
    langLabel: document.getElementById('lang-label'),
    btnTheme: document.getElementById('btn-theme'),
    btnSettings: document.getElementById('btn-settings'),
    winMin: document.getElementById('win-min'),
    winMax: document.getElementById('win-max'),
    winClose: document.getElementById('win-close'),

    sidebar: document.getElementById('sidebar'),
    detailsDrawer: document.getElementById('details-drawer'),
    tabPresets: document.getElementById('tab-presets'),
    tabHistory: document.getElementById('tab-history'),
    panelPresets: document.getElementById('panel-presets'),
    panelHistory: document.getElementById('panel-history'),
    historyCount: document.getElementById('history-count'),
    presetSearch: document.getElementById('preset-search'),
    historySearch: document.getElementById('history-search'),
    presetList: document.getElementById('preset-list'),
    historyList: document.getElementById('history-list'),
    btnAddPreset: document.getElementById('btn-add-preset'),
    btnClearHistory: document.getElementById('btn-clear-history'),

    viewport: document.getElementById('chatgpt-viewport'),
    viewportPlaceholder: document.getElementById('viewport-placeholder'),
    errorOverlay: document.getElementById('error-overlay'),
    errorMessage: document.getElementById('error-message'),
    btnRetryLoad: document.getElementById('btn-retry-load'),

    activeCategoryPill: document.getElementById('active-category-pill'),
    activeCategoryText: document.getElementById('active-category-text'),
    btnClearCategory: document.getElementById('btn-clear-category'),
    chkNewChat: document.getElementById('chk-new-chat'),
    promptInput: document.getElementById('prompt-input'),
    btnSendPrompt: document.getElementById('btn-send-prompt'),

    btnSyncLatest: document.getElementById('btn-sync-latest'),
    detailsEmpty: document.getElementById('details-empty'),
    detailsContent: document.getElementById('details-content'),
    detailCategory: document.getElementById('detail-category'),
    detailStatus: document.getElementById('detail-status'),
    detailPromptText: document.getElementById('detail-prompt-text'),
    detailTime: document.getElementById('detail-time'),
    detailAnswerContent: document.getElementById('detail-answer-content'),
    btnCopyDetail: document.getElementById('btn-copy-detail'),
    btnSaveDetail: document.getElementById('btn-save-detail'),
    btnPrintDetail: document.getElementById('btn-print-detail'),

    modalPreset: document.getElementById('modal-preset'),
    modalSettings: document.getElementById('modal-settings'),
    newPresetTitle: document.getElementById('new-preset-title'),
    newPresetCat: document.getElementById('new-preset-cat'),
    newPresetPrompt: document.getElementById('new-preset-prompt'),
    btnSavePreset: document.getElementById('btn-save-preset'),
    btnSettingLang: document.getElementById('btn-setting-lang'),
    chkAutoDetails: document.getElementById('chk-auto-details'),
    btnResetSession: document.getElementById('btn-reset-session'),
    toast: document.getElementById('toast')
  };

  function t(key) {
    const lang = state.settings.language === 'ml' ? 'ml' : 'en';
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  }

  let toastTimer = null;
  function showToast(message) {
    el.toast.textContent = message;
    el.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove('show'), 2400);
  }

  function applyLanguage() {
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      node.textContent = t(key);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => {
      const key = node.getAttribute('data-i18n-placeholder');
      node.setAttribute('placeholder', t(key));
    });
    el.langLabel.textContent = state.settings.language === 'ml' ? 'EN' : 'മലയാളം';
    updateStatusBadge();
    renderPresets();
    renderHistory();
    renderSelectedDetail();
  }

  function applyTheme() {
    const theme = state.settings.theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
  }

  function applyPanelState() {
    el.sidebar.classList.toggle('collapsed', !state.settings.sidebarOpen);
    el.detailsDrawer.classList.toggle('collapsed', !state.settings.detailsOpen);
    el.btnToggleSidebar.classList.toggle('active', Boolean(state.settings.sidebarOpen));
    el.btnToggleDetails.classList.toggle('active', Boolean(state.settings.detailsOpen));
    el.btnPin.classList.toggle('active', Boolean(state.settings.alwaysOnTop));
    el.chkAutoDetails.checked = Boolean(state.settings.autoOpenDetails);

    // Sync ChatGPT WebContentsView bounds during and after CSS transition
    syncViewportBounds();
    setTimeout(syncViewportBounds, 210);
  }

  function syncViewportBounds() {
    if (!isElectron) return;
    if (state.openModals.size > 0 || el.errorOverlay.classList.contains('visible')) {
      api.setViewportVisible(false);
      return;
    }
    const rect = el.viewport.getBoundingClientRect();
    api.setViewportVisible(true);
    api.setViewportBounds({
      x: rect.left,
      y: rect.top,
      width: rect.width,
      height: rect.height
    });
  }

  function updateStatusBadge() {
    el.statusDot.className = 'status-dot';
    if (el.errorOverlay.classList.contains('visible')) {
      el.statusDot.classList.add('warn');
      el.statusText.textContent = t('statusOffline');
      return;
    }
    if (state.bridgeState.isGenerating) {
      el.statusDot.classList.add('busy');
      el.statusText.textContent = t('statusGenerating');
      return;
    }
    if (state.bridgeState.isLoggedIn) {
      el.statusDot.classList.add('ready');
      el.statusText.textContent = t('statusReady');
      return;
    }
    if (state.bridgeState.hasLoginGate) {
      el.statusDot.classList.add('warn');
      el.statusText.textContent = t('statusLogin');
      return;
    }
    el.statusText.textContent = t('statusConnecting');
  }

  function setActiveCategory(cat) {
    state.activeCategory = cat || 'General';
    if (state.activeCategory && state.activeCategory !== 'General') {
      el.activeCategoryText.textContent = state.activeCategory;
      el.activeCategoryPill.style.display = 'inline-flex';
    } else {
      el.activeCategoryPill.style.display = 'none';
    }
  }

  // Safely sanitize captured HTML from ChatGPT before inserting into Details panel
  function renderSafeHtml(html, fallbackText) {
    if (!html) {
      const pre = document.createElement('div');
      pre.style.whiteSpace = 'pre-wrap';
      pre.textContent = fallbackText || '';
      return pre;
    }
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    const allowedTags = new Set([
      'P', 'BR', 'STRONG', 'B', 'EM', 'I', 'U', 'CODE', 'PRE',
      'UL', 'OL', 'LI', 'H1', 'H2', 'H3', 'H4', 'H5', 'BLOCKQUOTE',
      'TABLE', 'THEAD', 'TBODY', 'TR', 'TH', 'TD', 'HR', 'SPAN', 'DIV', 'A'
    ]);

    function cleanNode(node) {
      if (node.nodeType === Node.TEXT_NODE) {
        return document.createTextNode(node.textContent);
      }
      if (node.nodeType !== Node.ELEMENT_NODE) return null;
      const tag = node.tagName.toUpperCase();
      if (!allowedTags.has(tag)) {
        const frag = document.createDocumentFragment();
        node.childNodes.forEach((child) => {
          const cleaned = cleanNode(child);
          if (cleaned) frag.appendChild(cleaned);
        });
        return frag;
      }
      const elem = document.createElement(tag.toLowerCase());
      if (tag === 'A') {
        const href = node.getAttribute('href') || '';
        if (/^https?:\/\//i.test(href)) {
          elem.setAttribute('href', href);
          elem.style.color = 'var(--accent)';
          elem.addEventListener('click', (e) => {
            e.preventDefault();
            api.openExternal(href);
          });
        }
      }
      node.childNodes.forEach((child) => {
        const cleaned = cleanNode(child);
        if (cleaned) elem.appendChild(cleaned);
      });
      return elem;
    }

    const wrapper = document.createElement('div');
    doc.body.childNodes.forEach((child) => {
      const cleaned = cleanNode(child);
      if (cleaned) wrapper.appendChild(cleaned);
    });
    return wrapper;
  }

  function renderPresets() {
    const query = (el.presetSearch.value || '').trim().toLowerCase();
    const all = [...state.customTemplates, ...state.defaultTemplates];
    const filtered = all.filter((item) => {
      if (!query) return true;
      return (
        item.title.toLowerCase().includes(query) ||
        (item.titleMl && item.titleMl.toLowerCase().includes(query)) ||
        item.category.toLowerCase().includes(query) ||
        item.prompt.toLowerCase().includes(query)
      );
    });

    el.presetList.innerHTML = '';
    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.innerHTML = `<div class="empty-sub">No matching studio tools found.</div>`;
      el.presetList.appendChild(empty);
      return;
    }

    const useMl = state.settings.language === 'ml';
    filtered.forEach((tpl) => {
      const card = document.createElement('div');
      card.className = 'preset-card';
      card.setAttribute('role', 'button');
      card.tabIndex = 0;

      const top = document.createElement('div');
      top.className = 'preset-top';
      const catSpan = document.createElement('span');
      catSpan.className = 'preset-cat';
      catSpan.textContent = tpl.category;
      top.appendChild(catSpan);

      if (tpl.isCustom) {
        const delBtn = document.createElement('button');
        delBtn.className = 'preset-del';
        delBtn.title = 'Delete preset';
        delBtn.textContent = '×';
        delBtn.addEventListener('click', async (e) => {
          e.stopPropagation();
          state.customTemplates = await api.deleteCustomTemplate(tpl.id);
          renderPresets();
        });
        top.appendChild(delBtn);
      }

      const title = document.createElement('div');
      title.className = 'preset-title';
      title.textContent = useMl && tpl.titleMl ? tpl.titleMl : tpl.title;

      const desc = document.createElement('div');
      desc.className = 'preset-desc';
      desc.textContent = tpl.prompt;

      card.appendChild(top);
      card.appendChild(title);
      card.appendChild(desc);

      const activate = () => {
        setActiveCategory(tpl.category);
        el.promptInput.value = tpl.prompt;
        autoResizeTextarea();
        el.promptInput.focus();
        el.promptInput.setSelectionRange(el.promptInput.value.length, el.promptInput.value.length);
      };
      card.addEventListener('click', activate);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activate();
        }
      });

      el.presetList.appendChild(card);
    });
  }

  function formatShortTime(iso) {
    try {
      const d = new Date(iso);
      return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch (_err) {
      return '';
    }
  }

  function renderHistory() {
    el.historyCount.textContent = String(state.history.length);
    const query = (el.historySearch.value || '').trim().toLowerCase();
    const filtered = state.history.filter((entry) => {
      if (!query) return true;
      return (
        (entry.prompt || '').toLowerCase().includes(query) ||
        (entry.responseText || '').toLowerCase().includes(query) ||
        (entry.category || '').toLowerCase().includes(query)
      );
    });

    el.historyList.innerHTML = '';
    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.innerHTML = `
        <div class="empty-title">${t('emptyHistoryTitle')}</div>
        <div class="empty-sub">${t('emptyHistorySub')}</div>
      `;
      el.historyList.appendChild(empty);
      return;
    }

    filtered.forEach((entry) => {
      const card = document.createElement('div');
      card.className = `history-card${entry.id === state.selectedEntryId ? ' selected' : ''}`;

      const top = document.createElement('div');
      top.className = 'preset-top';
      const cat = document.createElement('span');
      cat.className = 'preset-cat';
      cat.textContent = entry.category || 'General';
      top.appendChild(cat);

      const delBtn = document.createElement('button');
      delBtn.className = 'preset-del';
      delBtn.textContent = '×';
      delBtn.title = 'Delete entry';
      delBtn.addEventListener('click', async (e) => {
        e.stopPropagation();
        state.history = await api.deleteHistory(entry.id);
        if (state.selectedEntryId === entry.id) {
          state.selectedEntryId = state.history[0]?.id || null;
        }
        renderHistory();
        renderSelectedDetail();
      });
      top.appendChild(delBtn);

      const promptEl = document.createElement('div');
      promptEl.className = 'history-prompt';
      promptEl.textContent = entry.prompt;

      const meta = document.createElement('div');
      meta.className = 'history-meta';
      const timeSpan = document.createElement('span');
      timeSpan.textContent = formatShortTime(entry.timestamp);
      const statusSpan = document.createElement('span');
      statusSpan.textContent =
        entry.status === 'streaming'
          ? t('statusStreaming')
          : entry.status === 'sending'
          ? t('statusSending')
          : entry.status === 'needs_login'
          ? t('statusNeedsLogin')
          : t('statusCompleted');
      meta.appendChild(timeSpan);
      meta.appendChild(statusSpan);

      card.appendChild(top);
      card.appendChild(promptEl);
      card.appendChild(meta);

      card.addEventListener('click', () => {
        state.selectedEntryId = entry.id;
        if (!state.settings.detailsOpen) {
          state.settings.detailsOpen = true;
          api.updateSettings({ detailsOpen: true });
          applyPanelState();
        }
        renderHistory();
        renderSelectedDetail();
      });

      el.historyList.appendChild(card);
    });
  }

  function getSelectedEntry() {
    if (!state.selectedEntryId) return null;
    return state.history.find((item) => item.id === state.selectedEntryId) || null;
  }

  function renderSelectedDetail() {
    const entry = getSelectedEntry();
    if (!entry) {
      el.detailsEmpty.style.display = 'flex';
      el.detailsContent.style.display = 'none';
      el.btnCopyDetail.disabled = true;
      el.btnSaveDetail.disabled = true;
      el.btnPrintDetail.disabled = true;
      return;
    }

    el.detailsEmpty.style.display = 'none';
    el.detailsContent.style.display = 'flex';

    el.detailCategory.textContent = entry.category || 'General';
    el.detailPromptText.textContent = entry.prompt || '';
    el.detailTime.textContent = formatShortTime(entry.timestamp);

    el.detailStatus.className = `detail-status ${entry.status || 'completed'}`;
    if (entry.status === 'sending') {
      el.detailStatus.textContent = t('statusSending');
    } else if (entry.status === 'streaming') {
      el.detailStatus.textContent = t('statusStreaming');
    } else if (entry.status === 'needs_login') {
      el.detailStatus.textContent = t('statusNeedsLogin');
    } else {
      el.detailStatus.textContent = t('statusCompleted');
    }

    el.detailAnswerContent.innerHTML = '';
    if (entry.responseText || entry.responseHtml) {
      el.detailAnswerContent.appendChild(renderSafeHtml(entry.responseHtml, entry.responseText));
    } else {
      const waiting = document.createElement('div');
      waiting.style.color = 'var(--text-muted)';
      waiting.style.fontSize = '12.5px';
      waiting.textContent = t('statusStreaming');
      el.detailAnswerContent.appendChild(waiting);
    }

    const hasAnswer = Boolean(entry.responseText && entry.responseText.trim().length > 0);
    el.btnCopyDetail.disabled = !hasAnswer;
    el.btnSaveDetail.disabled = !hasAnswer;
    el.btnPrintDetail.disabled = !hasAnswer;
  }

  function autoResizeTextarea() {
    el.promptInput.style.height = 'auto';
    el.promptInput.style.height = `${Math.min(124, Math.max(40, el.promptInput.scrollHeight))}px`;
    syncViewportBounds();
  }

  async function handleSendPrompt() {
    const text = el.promptInput.value.trim();
    if (!text) return;

    const category = state.activeCategory || 'General';
    const newChat = el.chkNewChat.checked;

    el.btnSendPrompt.disabled = true;
    try {
      const res = await api.sendPrompt({ prompt: text, category, newChat });
      if (res && res.entry) {
        state.selectedEntryId = res.entry.id;
        if (!state.history.some((h) => h.id === res.entry.id)) {
          state.history.unshift(res.entry);
        }
        if (state.settings.autoOpenDetails && !state.settings.detailsOpen) {
          state.settings.detailsOpen = true;
          api.updateSettings({ detailsOpen: true });
          applyPanelState();
        }
        el.promptInput.value = '';
        autoResizeTextarea();
        setActiveCategory('General');
        renderHistory();
        renderSelectedDetail();
        showToast(t('sentToast'));
      }
    } finally {
      el.btnSendPrompt.disabled = false;
    }
  }

  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.add('open');
    state.openModals.add(modalId);
    syncViewportBounds();
  }

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.remove('open');
    state.openModals.delete(modalId);
    syncViewportBounds();
  }

  function bindEvents() {
    // Window controls
    el.winMin.addEventListener('click', () => api.minimize());
    el.winMax.addEventListener('click', () => api.maximizeToggle());
    el.winClose.addEventListener('click', () => api.close());

    // ChatGPT navigation
    el.btnBack.addEventListener('click', () => api.goBack());
    el.btnForward.addEventListener('click', () => api.goForward());
    el.btnReload.addEventListener('click', () => {
      el.errorOverlay.classList.remove('visible');
      syncViewportBounds();
      api.reloadChatGPT();
    });
    el.btnRetryLoad.addEventListener('click', () => {
      el.errorOverlay.classList.remove('visible');
      syncViewportBounds();
      api.reloadChatGPT();
    });
    el.btnNewChat.addEventListener('click', () => api.newChat());
    el.btnLogin.addEventListener('click', () => api.openLogin());

    const updateZoom = async (delta) => {
      const factor = await api.setZoom(delta);
      el.zoomLabel.textContent = `${Math.round((factor || 1) * 100)}%`;
    };
    el.btnZoomOut.addEventListener('click', () => updateZoom(-0.1));
    el.btnZoomReset.addEventListener('click', () => updateZoom(0));
    el.btnZoomIn.addEventListener('click', () => updateZoom(0.1));

    // Layout toggles
    el.btnToggleSidebar.addEventListener('click', () => {
      state.settings.sidebarOpen = !state.settings.sidebarOpen;
      api.updateSettings({ sidebarOpen: state.settings.sidebarOpen });
      applyPanelState();
    });
    el.btnToggleDetails.addEventListener('click', () => {
      state.settings.detailsOpen = !state.settings.detailsOpen;
      api.updateSettings({ detailsOpen: state.settings.detailsOpen });
      applyPanelState();
    });
    el.btnPin.addEventListener('click', async () => {
      const next = !state.settings.alwaysOnTop;
      state.settings.alwaysOnTop = await api.setAlwaysOnTop(next);
      applyPanelState();
      showToast(state.settings.alwaysOnTop ? 'Pinned on top of other apps' : 'Unpinned window');
    });

    const toggleLanguage = () => {
      state.settings.language = state.settings.language === 'ml' ? 'en' : 'ml';
      api.updateSettings({ language: state.settings.language });
      applyLanguage();
    };
    el.btnLang.addEventListener('click', toggleLanguage);
    el.btnSettingLang.addEventListener('click', toggleLanguage);

    el.btnTheme.addEventListener('click', () => {
      state.settings.theme = state.settings.theme === 'light' ? 'dark' : 'light';
      api.updateSettings({ theme: state.settings.theme });
      applyTheme();
    });

    el.btnSettings.addEventListener('click', () => openModal('modal-settings'));
    el.btnAddPreset.addEventListener('click', () => {
      el.newPresetTitle.value = '';
      el.newPresetCat.value = '';
      el.newPresetPrompt.value = '';
      openModal('modal-preset');
      el.newPresetTitle.focus();
    });

    document.querySelectorAll('.modal-close').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.getAttribute('data-close')));
    });

    [el.modalPreset, el.modalSettings].forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeModal(backdrop.id);
      });
    });

    el.btnSavePreset.addEventListener('click', async () => {
      const title = el.newPresetTitle.value.trim();
      const category = el.newPresetCat.value.trim() || 'Custom';
      const prompt = el.newPresetPrompt.value.trim();
      if (!title || !prompt) {
        showToast('Please enter a preset name and prompt');
        return;
      }
      state.customTemplates = await api.addCustomTemplate({ title, category, prompt });
      renderPresets();
      closeModal('modal-preset');
      showToast('Custom studio preset saved');
    });

    el.chkAutoDetails.addEventListener('change', () => {
      state.settings.autoOpenDetails = el.chkAutoDetails.checked;
      api.updateSettings({ autoOpenDetails: state.settings.autoOpenDetails });
    });

    el.btnResetSession.addEventListener('click', async () => {
      await api.resetSession();
      closeModal('modal-settings');
      showToast('Signed out of ChatGPT session');
    });

    // Sidebar tabs
    [el.tabPresets, el.tabHistory].forEach((tabBtn) => {
      tabBtn.addEventListener('click', () => {
        const target = tabBtn.getAttribute('data-tab');
        el.tabPresets.classList.toggle('active', target === 'presets');
        el.tabHistory.classList.toggle('active', target === 'history');
        el.panelPresets.classList.toggle('hidden', target !== 'presets');
        el.panelHistory.classList.toggle('hidden', target !== 'history');
      });
    });

    el.presetSearch.addEventListener('input', renderPresets);
    el.historySearch.addEventListener('input', renderHistory);

    el.btnClearHistory.addEventListener('click', async () => {
      if (state.history.length === 0) return;
      state.history = await api.clearHistory();
      state.selectedEntryId = null;
      renderHistory();
      renderSelectedDetail();
    });

    // Composer events
    el.btnClearCategory.addEventListener('click', () => setActiveCategory('General'));
    el.promptInput.addEventListener('input', autoResizeTextarea);
    el.promptInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSendPrompt();
      }
    });
    el.btnSendPrompt.addEventListener('click', handleSendPrompt);

    // Details actions
    el.btnSyncLatest.addEventListener('click', () => api.pullLatestResponse());

    el.btnCopyDetail.addEventListener('click', async () => {
      const entry = getSelectedEntry();
      if (!entry || !entry.responseText) return;
      await api.copyText(entry.responseText);
      showToast(t('copiedToast'));
    });

    el.btnSaveDetail.addEventListener('click', async () => {
      const entry = getSelectedEntry();
      if (!entry) return;
      const res = await api.exportDetail(entry);
      if (res && res.ok) showToast(t('savedToast'));
    });

    el.btnPrintDetail.addEventListener('click', async () => {
      const entry = getSelectedEntry();
      if (!entry) return;
      await api.printDetail(entry);
    });

    // Keep embedded ChatGPT viewport perfectly aligned on resize
    const ro = new ResizeObserver(() => syncViewportBounds());
    ro.observe(el.viewport);
    window.addEventListener('resize', syncViewportBounds);

    // Subscriptions from main process
    api.onChatGPTStatus((status) => {
      el.btnBack.disabled = !status.canGoBack;
      el.btnForward.disabled = !status.canGoForward;
      if (status.loadError) {
        el.errorMessage.textContent = `${status.loadError.description} (${status.loadError.code})`;
        el.errorOverlay.classList.add('visible');
        syncViewportBounds();
      } else if (!status.isLoading) {
        el.errorOverlay.classList.remove('visible');
        el.viewportPlaceholder.style.display = 'none';
        syncViewportBounds();
      }
      updateStatusBadge();
    });

    api.onBridgeState((bridge) => {
      state.bridgeState = bridge || {};
      updateStatusBadge();
    });

    api.onResponseUpdate(({ entry }) => {
      if (!entry) return;
      const idx = state.history.findIndex((h) => h.id === entry.id);
      if (idx >= 0) state.history[idx] = entry;
      else state.history.unshift(entry);
      if (state.selectedEntryId === entry.id) {
        renderSelectedDetail();
      }
    });

    api.onResponseComplete(({ entry, synced }) => {
      if (!entry) return;
      const idx = state.history.findIndex((h) => h.id === entry.id);
      if (idx >= 0) state.history[idx] = entry;
      else state.history.unshift(entry);
      if (!state.selectedEntryId || state.selectedEntryId === entry.id || synced) {
        state.selectedEntryId = entry.id;
      }
      renderHistory();
      renderSelectedDetail();
      if (synced) showToast(t('syncedToast'));
    });

    api.onHistoryUpdated((history) => {
      state.history = Array.isArray(history) ? history : [];
      renderHistory();
      renderSelectedDetail();
    });

    api.onToast((payload) => {
      if (payload?.message) showToast(payload.message);
    });
  }

  async function init() {
    bindEvents();
    const data = await api.getStoreData();
    state.settings = { ...state.settings, ...(data.settings || {}) };
    state.defaultTemplates = data.defaultTemplates || [];
    state.customTemplates = data.customTemplates || [];
    state.history = data.history || [];
    state.selectedEntryId = state.history[0]?.id || null;

    applyTheme();
    applyPanelState();
    applyLanguage();
    syncViewportBounds();

    // If opened in browser preview mode (outside Electron), render simulated embedded ChatGPT panel
    if (!isElectron) {
      renderBrowserPreviewViewport();
    }
  }

  function renderBrowserPreviewViewport() {
    state.bridgeState = { isLoggedIn: true, isGenerating: false };
    updateStatusBadge();
    el.viewportPlaceholder.style.display = 'none';
    const mock = document.createElement('div');
    mock.className = 'preview-mock-chat';
    mock.innerHTML = `
      <div class="preview-mock-top">
        <strong style="font-size:14px;">ChatGPT (Live Embedded Session)</strong>
        <span class="preview-mock-chip">Signed in &bull; Persistent Session</span>
      </div>
      <div class="preview-mock-body">
        <div style="font-size:24px;font-weight:700;letter-spacing:-0.02em;">What can I help with?</div>
        <div style="font-size:13px;color:#9f9f9f;max-width:460px;">
          In the installed Windows app (<strong>Mariya Studio Photo Work</strong>), the live <code>chatgpt.com</code> workspace loads right here. Sign in with your ChatGPT account and everything you type below is sent directly to ChatGPT while details appear on the right.
        </div>
      </div>
      <div style="font-size:11.5px;color:#7d7d7d;text-align:center;">
        Live ChatGPT WebContentsView &bull; Mariya Studio Photo Work Desktop Plugin
      </div>
    `;
    el.viewport.appendChild(mock);
  }

  function createPreviewStub() {
    const sampleHistory = [
      {
        id: 'preview-1',
        timestamp: new Date().toISOString(),
        category: 'Retouching',
        prompt: 'Give me a portrait retouching workflow for outdoor bridal photos in warm golden hour lighting.',
        status: 'completed',
        responseText:
          '1. Exposure & White Balance (Camera Raw)\nSet Temp +250K for warm skin glow, recover Highlights (-35), and lift Shadows (+20).\n\n2. Natural Skin Retouching\nUse Frequency Separation (Gaussian Blur 6px for 24MP) to smooth blotches on the Low layer while keeping natural pore texture on the High layer.\n\n3. Eye & Jewelry Crispness\nAdd a Curves dodge layer at 15% Flow on the iris and gold ornaments.\n\n4. Studio Finishing\nApply subtle film grain (Amount 8) and export in sRGB at 300 DPI for wedding album print.',
        responseHtml:
          '<p><strong>1. Exposure &amp; White Balance (Camera Raw)</strong><br>Set Temp <code>+250K</code> for warm skin glow, recover Highlights (<code>-35</code>), and lift Shadows (<code>+20</code>).</p><p><strong>2. Natural Skin Retouching</strong><br>Use Frequency Separation (Gaussian Blur 6px for 24MP) to smooth uneven tones while keeping natural pore texture intact.</p><p><strong>3. Eye &amp; Jewelry Crispness</strong><br>Add a Curves dodge layer at 15% Flow on the iris and gold ornaments.</p><p><strong>4. Album Print Export</strong><br>Convert to sRGB, 300 DPI, 12x36 inch spread ready for Mariya Studio printing.</p>'
      }
    ];
    const defaults = [
      { id: 'tpl-1', title: 'Portrait Retouching Guide', titleMl: 'പോർട്രെയ്റ്റ് റീടച്ചിംഗ് ഗൈഡ്', category: 'Retouching', prompt: 'Give me a step-by-step Adobe Photoshop retouching workflow for: ' },
      { id: 'tpl-2', title: 'Wedding Album Layout & Captions', titleMl: 'വെഡ്ഡിംഗ് ആൽബം ലേഔട്ടും ക്യാപ്ഷനും', category: 'Album Design', prompt: 'Create elegant wedding album sheet layout ideas and English + Malayalam captions for: ' },
      { id: 'tpl-3', title: 'Passport & Visa Photo Specs', titleMl: 'പാസ്‌പോർട്ട് / വിസ ഫോട്ടോ സൈസ്', category: 'ID & Passport', prompt: 'Provide exact official photo dimensions and Photoshop crop settings for: ' },
      { id: 'tpl-4', title: 'AI Background & Photo Prompt', titleMl: 'AI ബാക്ക്ഗ്രൗണ്ട് & ഫോട്ടോ പ്രോംപ്റ്റ്', category: 'AI Creative', prompt: 'Write a detailed, photorealistic AI image generation prompt for: ' },
      { id: 'tpl-5', title: 'Photoshop Action / Script Helper', titleMl: 'ഫോട്ടോഷോപ്പ് ആക്ഷൻ / സ്ക്രിപ്റ്റ്', category: 'Photoshop', prompt: 'Write a clean Photoshop ExtendScript (.jsx) to automate: ' },
      { id: 'tpl-6', title: 'Client Quote & Studio Package', titleMl: 'കസ്റ്റമർ കൊട്ടേഷൻ & പാക്കേജ്', category: 'Studio Business', prompt: 'Draft a professional WhatsApp quotation message from Mariya Studio Photo Work for: ' }
    ];
    let listeners = {};
    return {
      minimize: async () => {},
      maximizeToggle: async () => false,
      close: async () => {},
      setAlwaysOnTop: async (f) => f,
      setViewportBounds: () => {},
      setViewportVisible: () => {},
      sendPrompt: async ({ prompt, category }) => {
        const entry = {
          id: `preview-${Date.now()}`,
          timestamp: new Date().toISOString(),
          category,
          prompt,
          status: 'completed',
          responseText: `ChatGPT received your studio prompt:\n"${prompt}"\n\nIn the installed Windows .exe app, ChatGPT streams the live response here automatically.`,
          responseHtml: `<p>ChatGPT received your studio prompt:</p><p><strong>${prompt.replace(/</g, '&lt;')}</strong></p><p>In the installed Windows <code>.exe</code> app, ChatGPT streams the full live answer here automatically.</p>`
        };
        sampleHistory.unshift(entry);
        return { ok: true, entry };
      },
      newChat: async () => {},
      reloadChatGPT: async () => {},
      goBack: async () => {},
      goForward: async () => {},
      openLogin: async () => {},
      resetSession: async () => {},
      setZoom: async () => 1,
      pullLatestResponse: async () => {},
      getStoreData: async () => ({ settings: state.settings, history: sampleHistory, defaultTemplates: defaults, customTemplates: [] }),
      updateSettings: async (s) => s,
      deleteHistory: async (id) => sampleHistory.filter((x) => x.id !== id),
      clearHistory: async () => [],
      addCustomTemplate: async (t) => [{ ...t, id: `c-${Date.now()}`, isCustom: true }],
      deleteCustomTemplate: async () => [],
      copyText: async (txt) => navigator.clipboard?.writeText(txt).catch(() => {}),
      exportDetail: async () => ({ ok: true }),
      printDetail: async () => ({ ok: true }),
      openExternal: async () => {},
      onWindowState: (cb) => (listeners.ws = cb),
      onChatGPTStatus: (cb) => (listeners.cs = cb),
      onBridgeState: (cb) => (listeners.bs = cb),
      onResponseUpdate: (cb) => (listeners.ru = cb),
      onResponseComplete: (cb) => (listeners.rc = cb),
      onHistoryUpdated: (cb) => (listeners.hu = cb),
      onToast: (cb) => (listeners.t = cb)
    };
  }

  init();
})();

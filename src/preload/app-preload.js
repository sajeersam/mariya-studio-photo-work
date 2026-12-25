const { contextBridge, ipcRenderer } = require('electron');

function subscribe(channel, callback) {
  const listener = (_event, payload) => callback(payload);
  ipcRenderer.on(channel, listener);
  return () => ipcRenderer.removeListener(channel, listener);
}

contextBridge.exposeInMainWorld('mariyaStudio', {
  // Window controls
  minimize: () => ipcRenderer.invoke('window:minimize'),
  maximizeToggle: () => ipcRenderer.invoke('window:maximize-toggle'),
  close: () => ipcRenderer.invoke('window:close'),
  isMaximized: () => ipcRenderer.invoke('window:is-maximized'),
  setAlwaysOnTop: (flag) => ipcRenderer.invoke('window:set-always-on-top', flag),

  // Viewport bounds synchronization for embedded ChatGPT WebContentsView
  setViewportBounds: (bounds) => ipcRenderer.send('viewport:set-bounds', bounds),
  setViewportVisible: (visible) => ipcRenderer.send('viewport:set-visible', visible),

  // ChatGPT controls & two-way prompt bridge
  sendPrompt: (payload) => ipcRenderer.invoke('chatgpt:send-prompt', payload),
  newChat: () => ipcRenderer.invoke('chatgpt:new-chat'),
  reloadChatGPT: () => ipcRenderer.invoke('chatgpt:reload'),
  goBack: () => ipcRenderer.invoke('chatgpt:back'),
  goForward: () => ipcRenderer.invoke('chatgpt:forward'),
  openLogin: () => ipcRenderer.invoke('chatgpt:open-login'),
  resetSession: () => ipcRenderer.invoke('chatgpt:reset-session'),
  setZoom: (delta) => ipcRenderer.invoke('chatgpt:set-zoom', delta),
  pullLatestResponse: () => ipcRenderer.invoke('chatgpt:pull-latest'),
  focusChatGPT: () => ipcRenderer.invoke('chatgpt:focus'),

  // Store & Studio utilities
  getStoreData: () => ipcRenderer.invoke('store:get-all'),
  updateSettings: (partial) => ipcRenderer.invoke('store:update-settings', partial),
  deleteHistory: (id) => ipcRenderer.invoke('store:delete-history', id),
  clearHistory: () => ipcRenderer.invoke('store:clear-history'),
  addCustomTemplate: (tpl) => ipcRenderer.invoke('store:add-template', tpl),
  deleteCustomTemplate: (id) => ipcRenderer.invoke('store:delete-template', id),
  copyText: (text) => ipcRenderer.invoke('studio:copy-text', text),
  exportDetail: (payload) => ipcRenderer.invoke('studio:export-detail', payload),
  printDetail: (payload) => ipcRenderer.invoke('studio:print-detail', payload),
  openExternal: (url) => ipcRenderer.invoke('studio:open-external', url),

  // Event subscriptions from main process
  onWindowState: (cb) => subscribe('window:state', cb),
  onChatGPTStatus: (cb) => subscribe('chatgpt:status', cb),
  onBridgeState: (cb) => subscribe('bridge:state', cb),
  onResponseUpdate: (cb) => subscribe('chatgpt:response-update', cb),
  onResponseComplete: (cb) => subscribe('chatgpt:response-complete', cb),
  onHistoryUpdated: (cb) => subscribe('store:history-updated', cb),
  onToast: (cb) => subscribe('studio:toast', cb)
});

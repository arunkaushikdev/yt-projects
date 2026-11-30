const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('expensesApi', {
  list: () => ipcRenderer.invoke('expenses:list'),
  add: (expense) => ipcRenderer.invoke('expenses:add', expense),
  remove: (id) => ipcRenderer.invoke('expenses:remove', id),
  stats: () => ipcRenderer.invoke('expenses:stats'),
  exportCsv: () => ipcRenderer.invoke('expenses:export-csv'),
  importCsv: () => ipcRenderer.invoke('expenses:import-csv'),
  importText: (text) => ipcRenderer.invoke('expenses:import-text', text),
  pasteExpenses: () => ipcRenderer.invoke('clipboard:paste-expenses'),
  copySummary: () => ipcRenderer.invoke('clipboard:copy-summary'),
  getPreferences: () => ipcRenderer.invoke('settings:get'),
  setPreference: (key, value) =>
    ipcRenderer.invoke('settings:set', key, value),
  reportError: (message) => ipcRenderer.invoke('log:page-error', message),
  getBudget: () => ipcRenderer.invoke('budget:get'),
  setBudget: (amount) => ipcRenderer.invoke('budget:set', amount),
  showExpenseMenu: (expense) => ipcRenderer.invoke('expenses:context-menu', expense),
  openLink: (key) => ipcRenderer.invoke('help:open-link', key),
  // Menu clicks arrive as plain strings. We pass only the string on: never the raw event
  onMenuAction: (callback) => {
    const listener = (event, action) => callback(action);
    ipcRenderer.on('menu:action', listener);
    return () => ipcRenderer.removeListener('menu:action', listener);
  },
});

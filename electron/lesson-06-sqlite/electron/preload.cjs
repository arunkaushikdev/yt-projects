const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('expensesApi', {
  list: () => ipcRenderer.invoke('expenses:list'),
  add: (expense) => ipcRenderer.invoke('expenses:add', expense),
  remove: (id) => ipcRenderer.invoke('expenses:remove', id),
  stats: () => ipcRenderer.invoke('expenses:stats'),
  exportCsv: () => ipcRenderer.invoke('expenses:export-csv'),
  importCsv: () => ipcRenderer.invoke('expenses:import-csv'),
});

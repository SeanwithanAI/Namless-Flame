// Exposes a tiny, safe API to the game page.
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('desktop', {
  display: (o) => ipcRenderer.invoke('display', o),
  quit: () => ipcRenderer.invoke('quit')
});

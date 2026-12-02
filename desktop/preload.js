// Exposes a tiny, safe API to the game page.
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('desktop', {
  display: (o) => ipcRenderer.invoke('display', o),
  quit: () => ipcRenderer.invoke('quit'),
  steam: () => ipcRenderer.invoke('steam'),             // true when the game is running on Steam
  achieve: (ids) => ipcRenderer.invoke('achieve', ids)   // unlock these Steam achievements (their API names)
});

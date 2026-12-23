const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('atmAPI', {
  quit: () => ipcRenderer.send('atm:quit')
});

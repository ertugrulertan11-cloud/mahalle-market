const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('mmNative', {
  saveGame: json => ipcRenderer.sendSync('mm:save', json),
  loadGame: () => ipcRenderer.sendSync('mm:load'),
  info: () => ipcRenderer.sendSync('mm:info'),
  quit: () => ipcRenderer.send('mm:quit'),
  relaunch: () => ipcRenderer.send('mm:relaunch'),
  onUpdate: cb => ipcRenderer.on('mm:update', (e, info) => cb(info)),
});

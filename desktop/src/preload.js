// Sichere Brücke zwischen Spiel/Launcher und dem Desktop-Prozess
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('peckDesktop', {
  getCfg: () => ipcRenderer.invoke('cfg:get'),
  play: cfg => ipcRenderer.send('play', cfg),
  quit: () => ipcRenderer.send('quit'),
  minimize: () => ipcRenderer.send('minimize'),
  openSaves: () => ipcRenderer.send('open-saves'),
});

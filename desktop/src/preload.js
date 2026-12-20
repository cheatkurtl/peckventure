// Sichere Brücke zwischen Spiel/Launcher und dem Desktop-Prozess
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('peckDesktop', {
  getCfg: () => ipcRenderer.invoke('cfg:get'),
  play: cfg => ipcRenderer.send('play', cfg),
  quit: () => ipcRenderer.send('quit'),
  minimize: () => ipcRenderer.send('minimize'),
  openSaves: () => ipcRenderer.send('open-saves'),
  version: () => ipcRenderer.invoke('app:version'),
  mpHost: port => ipcRenderer.invoke('mp:host', port),
  mpStop: () => ipcRenderer.invoke('mp:stop'),
  lanIPs: () => ipcRenderer.invoke('mp:ips'),
  checkUpdate: () => ipcRenderer.invoke('update:check'),
  installUpdate: () => ipcRenderer.invoke('update:install'),
  onUpdateProgress: cb => ipcRenderer.on('update:progress', (e, p) => cb(p)),
});

// Sichere Brücke zwischen Spiel/Launcher und dem Desktop-Prozess
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('peckDesktop', {
  getCfg: () => ipcRenderer.invoke('cfg:get'),
  setCfg: c => ipcRenderer.send('cfg:set', c),
  play: cfg => ipcRenderer.send('play', cfg),
  quit: () => ipcRenderer.send('quit'),
  minimize: () => ipcRenderer.send('minimize'),
  openSaves: () => ipcRenderer.send('open-saves'),
  saveShot: (name, dataUrl) => ipcRenderer.invoke('shot:save', name, dataUrl),
  version: () => ipcRenderer.invoke('app:version'),
  mpHost: port => ipcRenderer.invoke('mp:host', port),
  mpStop: () => ipcRenderer.invoke('mp:stop'),
  lanIPs: () => ipcRenderer.invoke('mp:ips'),
  serverStatus: () => ipcRenderer.invoke('server:status'),
  serverStart: () => ipcRenderer.invoke('server:start'),
  serverStop: () => ipcRenderer.invoke('server:stop'),
  serverCreate: d => ipcRenderer.invoke('server:create', d),
  serverAutostart: on => ipcRenderer.invoke('server:autostart', on),
  checkUpdate: () => ipcRenderer.invoke('update:check'),
  installUpdate: () => ipcRenderer.invoke('update:install'),
  onUpdateProgress: cb => ipcRenderer.on('update:progress', (e, p) => cb(p)),
  onUpdateState: cb => ipcRenderer.on('update:state', (e, st) => cb(st)),
});

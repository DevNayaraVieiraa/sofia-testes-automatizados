const { contextBridge, ipcRenderer } = require('electron');

// Expose APIs seguras para o renderer process
contextBridge.exposeInMainWorld('electronAPI', {
  // Store operations
  getStoreValue: (key) => ipcRenderer.invoke('get-store-value', key),
  setStoreValue: (key, value) => ipcRenderer.invoke('set-store-value', key, value),
  
  // Notifications
  showNotification: (title, message) => ipcRenderer.invoke('show-notification', title, message),
  
  // File operations
  saveFileDialog: (defaultPath, filters) => ipcRenderer.invoke('save-file-dialog', defaultPath, filters),
  
  // Menu actions
  onMenuAction: (callback) => ipcRenderer.on('menu-action', callback),
  removeMenuActionListener: () => ipcRenderer.removeAllListeners('menu-action'),
  
  // Platform info
  platform: process.platform,
  
  // App info
  appVersion: require('../../package.json').version || '1.0.0'
});

// Prevent new window creation
window.addEventListener('DOMContentLoaded', () => {
  const links = document.querySelectorAll('a[href]');
  links.forEach(link => {
    const url = link.getAttribute('href');
    if (url && url.startsWith('http')) {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        // Links externos serão tratados pelo main process
      });
    }
  });
});
const { app, BrowserWindow, Menu, shell, ipcMain, dialog } = require('electron');
const path = require('path');
// Removendo o electron-is-dev e criando uma função própria
const isDev = process.env.NODE_ENV === 'development' || process.env.ELECTRON_IS_DEV === '1' || !app.isPackaged;
const Store = require('electron-store');
const notifier = require('node-notifier');

// Store para salvar configurações
const store = new Store();

let mainWindow;

function createWindow() {
  // Janela principal
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1200,
    minHeight: 700,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false,
      preload: path.join(__dirname, 'preload.js')
    },
    icon: path.join(__dirname, 'icon.png'),
    show: false,
    titleBarStyle: process.platform === 'darwin' ? 'hiddenInset' : 'default'
  });

  // Carrega a aplicação
  const startUrl = isDev 
    ? 'http://localhost:3000' 
    : `file://${path.join(__dirname, '../build/index.html')}`;
  
  mainWindow.loadURL(startUrl);

  // Mostra a janela quando pronta
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
    
    // Foco inicial
    if (isDev) {
      mainWindow.webContents.openDevTools();
    }
  });

  // Menu personalizado
  createMenu();

  // Eventos da janela
  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  // Links externos abrem no navegador
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });
}

function createMenu() {
  const template = [
    {
      label: 'Arquivo',
      submenu: [
        {
          label: 'Novo Teste',
          accelerator: 'CmdOrCtrl+N',
          click: () => {
            mainWindow.webContents.send('menu-action', 'new-test');
          }
        },
        {
          label: 'Importar Configuração',
          click: async () => {
            const result = await dialog.showOpenDialog(mainWindow, {
              properties: ['openFile'],
              filters: [
                { name: 'JSON', extensions: ['json'] },
                { name: 'Todos os arquivos', extensions: ['*'] }
              ]
            });
            
            if (!result.canceled) {
              mainWindow.webContents.send('menu-action', 'import-config', result.filePaths[0]);
            }
          }
        },
        {
          label: 'Exportar Relatório',
          accelerator: 'CmdOrCtrl+E',
          click: () => {
            mainWindow.webContents.send('menu-action', 'export-report');
          }
        },
        { type: 'separator' },
        {
          role: process.platform === 'darwin' ? 'close' : 'quit'
        }
      ]
    },
    {
      label: 'Testes',
      submenu: [
        {
          label: 'Executar Todos',
          accelerator: 'CmdOrCtrl+R',
          click: () => {
            mainWindow.webContents.send('menu-action', 'run-all');
          }
        },
        {
          label: 'Parar Execução',
          accelerator: 'CmdOrCtrl+S',
          click: () => {
            mainWindow.webContents.send('menu-action', 'stop-tests');
          }
        },
        { type: 'separator' },
        {
          label: 'Configurações de Teste',
          click: () => {
            mainWindow.webContents.send('menu-action', 'test-settings');
          }
        }
      ]
    },
    {
      label: 'Visualizar',
      submenu: [
        { role: 'reload' },
        { role: 'forceReload' },
        { role: 'toggleDevTools' },
        { type: 'separator' },
        { role: 'resetZoom' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
        { type: 'separator' },
        { role: 'togglefullscreen' }
      ]
    },
    {
      label: 'Janela',
      submenu: [
        { role: 'minimize' },
        { role: 'close' }
      ]
    },
    {
      label: 'Ajuda',
      submenu: [
        {
          label: 'Sobre SOFIA QA',
          click: () => {
            dialog.showMessageBox(mainWindow, {
              type: 'info',
              title: 'Sobre',
              message: 'SOFIA QA Automation Dashboard',
              detail: 'Versão 1.0.0\nSistema de automação de testes para plataforma SOFIA\n\n© 2024 Sua Empresa'
            });
          }
        },
        {
          label: 'Documentação',
          click: () => {
            shell.openExternal('https://github.com/seuusuario/sofia-qa-automation');
          }
        }
      ]
    }
  ];

  // Menu específico para macOS
  if (process.platform === 'darwin') {
    template.unshift({
      label: app.getName(),
      submenu: [
        { role: 'about' },
        { type: 'separator' },
        { role: 'services', submenu: [] },
        { type: 'separator' },
        { role: 'hide' },
        { role: 'hideothers' },
        { role: 'unhide' },
        { type: 'separator' },
        { role: 'quit' }
      ]
    });
  }

  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);
}

// Handlers IPC
ipcMain.handle('get-store-value', (event, key) => {
  return store.get(key);
});

ipcMain.handle('set-store-value', (event, key, value) => {
  store.set(key, value);
});

ipcMain.handle('show-notification', (event, title, message) => {
  notifier.notify({
    title: title,
    message: message,
    icon: path.join(__dirname, 'icon.png'),
    sound: true,
    wait: false
  });
});

ipcMain.handle('save-file-dialog', async (event, defaultPath, filters) => {
  const result = await dialog.showSaveDialog(mainWindow, {
    defaultPath: defaultPath,
    filters: filters
  });
  return result;
});

// Eventos do app
app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// Segurança
app.on('web-contents-created', (event, contents) => {
  contents.on('new-window', (event, navigationUrl) => {
    event.preventDefault();
    shell.openExternal(navigationUrl);
  });
});

// Auto-updater (placeholder para futuras atualizações)
app.on('ready', () => {
  if (!isDev) {
    // Implementar auto-updater aqui se necessário
  }
});
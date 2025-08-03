const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 400,
    height: 600,
    resizable: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
  });
  // 💥 Remove default menu
  win.setMenu(null);

  // Load the built Vite app
  win.loadURL('http://localhost:5176'); 
  win.loadFile(path.join(__dirname, '../dist/index.html')); 

}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const fs = require("fs");

const downloadsPath = app.getPath("downloads");
const helloFilePath = path.join(downloadsPath, "hello.txt");

function writeFile(_, data) {
  fs.writeFileSync(helloFilePath, data);
}

function readFile() {
  if (!fs.existsSync(helloFilePath)) {
    return "";
  }
  const res = fs.readFileSync(helloFilePath).toString();
  return res;
}

ipcMain.on("file-save", writeFile);
ipcMain.handle("file-read", readFile);

const createWindow = () => {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
    },
  });
  win.loadFile("./src/index.html");
};

app.on("ready", () => {
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

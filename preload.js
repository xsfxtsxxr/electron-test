const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("myAPI", {
  version: process.versions.electron,
  saveFile: (data) => {
    ipcRenderer.send("file-save", data);
  },
  readFile() {
    return ipcRenderer.invoke("file-read");
  },
});

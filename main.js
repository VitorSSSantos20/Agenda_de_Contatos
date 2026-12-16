const { app, BrowserWindow } = require('electron')

function criarJanela() {
    const janela = new BrowserWindow({
        width: 900,
        height: 650,
        minWidth: 700,
        minHeight: 500,
        title: 'Agenda de Contatos',
        webPreferences: {
            contextIsolation: true,
            nodeIntegration: false
        }
    })

    janela.loadFile('index.html')
}

app.whenReady().then(() => {
    criarJanela()

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            criarJanela()
        }
    })
})

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit()
    }
})
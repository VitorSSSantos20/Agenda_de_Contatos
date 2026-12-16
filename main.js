const { app, BrowserWindow } = require('electron')
const { criarRepositorio } = require('./repositorio')

let repositorio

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
    repositorio = criarRepositorio(app.getPath('userData'))

    repositorio.listarContatos()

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
const { app, BrowserWindow, ipcMain, Menu } = require('electron')
const path = require('node:path')
const { criarRepositorio } = require('./repositorio')
const { criarService } = require('./service')

function criarJanela() {
    const janela = new BrowserWindow({
        width: 900,
        height: 650,
        minWidth: 700,
        minHeight: 500,
        title: 'Agenda de Contatos',
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            contextIsolation: true,
            nodeIntegration: false
        }
    })

    criarMenu(janela)

    janela.loadFile('index.html')
}

function criarMenu(janela) {
    const modeloMenu = [
        {
            label: 'Arquivo',
            submenu: [
                {
                    label: 'Novo contato',
                    accelerator: 'CmdOrCtrl+N',
                    click: () => {
                        if (!janela.isDestroyed()) {
                            janela.webContents.send('novo-contato')
                        }
                    }
                },
                {
                    type: 'separator'
                },
                {
                    label: 'Sair',
                    role: 'quit'
                }
            ]
        },
        {
            label: 'Editar',
            submenu: [
                { label: 'Desfazer', role: 'undo' },
                { label: 'Refazer', role: 'redo' },
                { type: 'separator' },
                { label: 'Recortar', role: 'cut' },
                { label: 'Copiar', role: 'copy' },
                { label: 'Colar', role: 'paste' },
                { label: 'Selecionar tudo', role: 'selectAll' }
            ]
        },
        {
            label: 'Exibir',
            submenu: [
                { label: 'Recarregar', role: 'reload' },
                {
                    label: 'Ferramentas do desenvolvedor',
                    role: 'toggleDevTools'
                }
            ]
        }
    ]

    const menu = Menu.buildFromTemplate(modeloMenu)

    Menu.setApplicationMenu(menu)
}

function configurarIPC(service) {

    ipcMain.handle('listar-contatos', () => {
        return service.listarContatos()
    })

    ipcMain.handle('cadastrar-contato', (evento, nome, telefone) => {
        return service.cadastrarContato(nome, telefone)
    })

}

app.whenReady().then(() => {
    const repositorio = criarRepositorio(app.getPath('userData'))
    const service = criarService(repositorio)

    repositorio.listarContatos()

    configurarIPC(service)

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
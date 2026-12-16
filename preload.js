const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('api', {

    listarContatos: () => {
        return ipcRenderer.invoke('listar-contatos')
    },

    cadastrarContato: (nome, telefone) => {
        return ipcRenderer.invoke('cadastrar-contato', nome, telefone)
    },

    aoNovoContato: (callback) => {
        ipcRenderer.on('novo-contato', () => {
            callback()
        })
    }

})
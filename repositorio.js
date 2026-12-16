const fs = require('node:fs')
const path = require('node:path')

function criarRepositorio(pasta) {
    const caminhoArquivo = path.join(pasta, 'contatos.json')

    function listarContatos() {
        if (!fs.existsSync(caminhoArquivo)) {
            fs.mkdirSync(pasta, { recursive: true })
            fs.writeFileSync(caminhoArquivo, '[]', 'utf8')
        }

        const dados = fs.readFileSync(caminhoArquivo, 'utf8')
        const contatos = JSON.parse(dados)

        if (!Array.isArray(contatos)) {
            throw new Error('Formato inválido do arquivo de contatos.')
        }

        return contatos
    }

    function salvarContato(contato) {
        const contatos = listarContatos()

        contatos.push(contato)

        fs.writeFileSync(
            caminhoArquivo,
            JSON.stringify(contatos, null, 2),
            'utf8'
        )

        return contato
    }

    return {
        listarContatos,
        salvarContato
    }
}

module.exports = { criarRepositorio }
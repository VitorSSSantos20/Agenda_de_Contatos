function criarService(repositorio) {

    function listarContatos() {
        return repositorio.listarContatos()
    }

    function cadastrarContato(nome, telefone) {
        nome = typeof nome === 'string' ? nome.trim() : ''
        telefone = typeof telefone === 'string' ? telefone.trim() : ''

        if (!nome) {
            return {
                ok: false,
                mensagem: 'O nome é obrigatório.'
            }
        }

        const numero = telefone.replace(/\D/g, '')

        if (!numero) {
            return {
                ok: false,
                mensagem: 'Informe um telefone válido.'
            }
        }

        const contatos = repositorio.listarContatos()

        const telefoneDuplicado = contatos.some(contato => {
            return contato.telefone.replace(/\D/g, '') === numero
        })

        if (telefoneDuplicado) {
            return {
                ok: false,
                mensagem: 'Este telefone já está cadastrado.'
            }
        }

        const contato = {
            nome,
            telefone
        }

        repositorio.salvarContato(contato)

        return {
            ok: true,
            mensagem: 'Contato cadastrado com sucesso.'
        }
    }

    return {
        listarContatos,
        cadastrarContato
    }
}

module.exports = { criarService }
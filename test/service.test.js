const test = require('node:test')
const assert = require('node:assert/strict')
const { criarService } = require('../service')

function criarRepositorioTeste() {
    const contatos = []

    return {
        listarContatos() {
            return contatos
        },

        salvarContato(contato) {
            contatos.push(contato)
            return contato
        }
    }
}

test('Não deve cadastrar um contato sem nome', () => {
    const repositorio = criarRepositorioTeste()
    const service = criarService(repositorio)

    const resultado = service.cadastrarContato('', '99999991234')

    assert.equal(resultado.sucesso, false)
    assert.equal(resultado.mensagem, 'O nome é obrigatório.')
    assert.equal(repositorio.listarContatos().length, 0)
})

test('Não deve aceitar um nome apenas com espaços', () => {
    const repositorio = criarRepositorioTeste()
    const service = criarService(repositorio)

    const resultado = service.cadastrarContato('   ', '99999991234')

    assert.equal(resultado.sucesso, false)
    assert.equal(resultado.mensagem, 'O nome é obrigatório.')
    assert.equal(repositorio.listarContatos().length, 0)
})

test('Não deve cadastrar um contato sem telefone', () => {
    const repositorio = criarRepositorioTeste()
    const service = criarService(repositorio)

    const resultado = service.cadastrarContato('Maria', '')

    assert.equal(resultado.sucesso, false)
    assert.equal(resultado.mensagem, 'Informe um telefone válido.')
    assert.equal(repositorio.listarContatos().length, 0)
})

test('Não deve permitir telefones duplicados', () => {
    const repositorio = criarRepositorioTeste()
    const service = criarService(repositorio)

    service.cadastrarContato('Maria', '(99) 99999-1234')

    const resultado = service.cadastrarContato(
        'Pedro',
        '99999991234'
    )

    assert.equal(resultado.sucesso, false)
    assert.equal(
        resultado.mensagem,
        'Este telefone já está cadastrado.'
    )
    assert.equal(repositorio.listarContatos().length, 1)
})

test('Deve cadastrar um contato com dados válidos', () => {
    const repositorio = criarRepositorioTeste()
    const service = criarService(repositorio)

    const resultado = service.cadastrarContato(
        'Vitor',
        '99999991234'
    )

    assert.equal(resultado.sucesso, true)
    assert.equal(
        resultado.mensagem,
        'Contato cadastrado com sucesso.'
    )

    assert.deepEqual(repositorio.listarContatos(), [
        {
            nome: 'Vitor',
            telefone: '99999991234'
        }
    ])
})
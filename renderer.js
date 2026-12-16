const formulario = document.getElementById('formContato')
const campoNome = document.getElementById('nome')
const campoTelefone = document.getElementById('telefone')
const listaContatos = document.getElementById('listaContatos')
const listaVazia = document.getElementById('listaVazia')
const mensagem = document.getElementById('mensagem')
const botao = formulario.querySelector('button')

let temporizador

function limparMensagem() {
    clearTimeout(temporizador)
    mensagem.textContent = ''
    mensagem.className = ''
}

function mostrarMensagem(texto, sucesso) {
    limparMensagem()

    mensagem.textContent = texto
    mensagem.className = sucesso ? 'sucesso' : 'erro'

    if (sucesso) {
        temporizador = setTimeout(limparMensagem, 4000)
    }
}

async function carregarContatos() {
    const contatos = await window.api.listarContatos()

    listaContatos.replaceChildren()

    listaVazia.hidden = contatos.length > 0

    contatos.forEach(contato => {
        const item = document.createElement('li')

        const nome = document.createElement('strong')
        nome.textContent = contato.nome

        const telefone = document.createElement('span')
        telefone.textContent = contato.telefone

        item.appendChild(nome)
        item.appendChild(telefone)

        listaContatos.appendChild(item)
    })
}

formulario.addEventListener('input', limparMensagem)

formulario.addEventListener('submit', async (evento) => {
    evento.preventDefault()

    if (botao.disabled) {
        return
    }

    const nome = campoNome.value
    const telefone = campoTelefone.value

    botao.disabled = true

    try {
        const resultado = await window.api.cadastrarContato(
            nome,
            telefone
        )

        mostrarMensagem(resultado.mensagem, resultado.sucesso)

        if (resultado.sucesso) {
            formulario.reset()
            campoNome.focus()

            try {
                await carregarContatos()
            } catch (erro) {
                mostrarMensagem(
                    'Contato salvo, mas não foi possível atualizar a lista.',
                    false
                )
                console.error(erro)
            }
        }

    } catch (erro) {
        mostrarMensagem('Erro ao processar o contato.', false)
        console.error(erro)
    } finally {
        botao.disabled = false
    }
})

carregarContatos().catch(erro => {
    mostrarMensagem('Erro ao carregar os contatos.', false)
    console.error(erro)
})
window.api.aoNovoContato(() => {
    limparMensagem()
    campoNome.focus()
})
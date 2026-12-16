const formulario = document.getElementById('formContato')
const campoNome = document.getElementById('nome')
const campoTelefone = document.getElementById('telefone')
const listaContatos = document.getElementById('listaContatos')
const listaVazia = document.getElementById('listaVazia')
const mensagem = document.getElementById('mensagem')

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

formulario.addEventListener('submit', async (evento) => {
    evento.preventDefault()

    const nome = campoNome.value
    const telefone = campoTelefone.value

    try {
        const resultado = await window.api.cadastrarContato(
            nome,
            telefone
        )

        mensagem.textContent = resultado.mensagem

        if (resultado.sucesso) {
            formulario.reset()
            campoNome.focus()

            await carregarContatos()
        }

    } catch (erro) {
        mensagem.textContent = 'Erro ao processar o contato.'
        console.error(erro)
    }
})

carregarContatos().catch(erro => {
    mensagem.textContent = 'Erro ao carregar os contatos.'
    console.error(erro)
})
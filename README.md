# Agenda de Contatos

Aplicativo desktop desenvolvido como atividade de reposição da
disciplina de Programação Desktop, utilizando Electron, Node.js,
HTML, CSS e JavaScript.

O objetivo do projeto foi desenvolver uma agenda que permita
cadastrar e consultar contatos, armazenando os dados localmente
e aplicando os conceitos de comunicação entre processos,
validação de dados e testes automatizados.

## Funcionalidades

- Cadastro de contatos com nome e telefone.
- Listagem dos contatos cadastrados.
- Validação de nome obrigatório.
- Validação de telefone preenchido.
- Bloqueio de telefones duplicados.
- Mensagens de erro e sucesso.
- Armazenamento local em arquivo JSON.
- Menu nativo com a opção Novo contato.
- Atalho Ctrl + N para selecionar o campo de nome.
- Testes automatizados das regras de cadastro.

## Tecnologias utilizadas

- Electron
- Node.js
- JavaScript
- HTML5
- CSS3
- JSON
- Node Test Runner (node:test)

## Como executar o projeto

É necessário ter o Node.js, npm e Git instalados no computador.

O projeto foi desenvolvido utilizando o Node.js 26.13.0
e o Electron 45.7.0.

### 1. Clonar o repositório

```bash
git clone https://github.com/VitorSSSantos20/Agenda_de_Contatos.git
```

### 2. Entrar na pasta do projeto

```bash
cd Agenda_de_Contatos
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Iniciar o aplicativo

```bash
npm start
```

## Estrutura do projeto

| Arquivo | Responsabilidade |
|---|---|
| main.js | Criação da janela, menu e comunicação IPC |
| preload.js | Comunicação entre a interface e o processo principal |
| renderer.js | Controle do formulário e da lista de contatos |
| service.js | Validações e regras de negócio |
| repositorio.js | Leitura e gravação dos contatos |
| index.html | Estrutura da interface |
| style.css | Estilização da aplicação |
| test/service.test.js | Testes automatizados |
| package.json | Dependências e comandos do projeto |

## Funcionamento do cadastro

Quando o usuário preenche o formulário e clica no botão
Adicionar contato, o renderer.js captura o nome e o telefone
informados.

Em seguida, os dados são enviados por meio do window.api,
disponibilizado pelo preload.js utilizando o contextBridge.

O preload utiliza o ipcRenderer.invoke para enviar a solicitação
ao processo principal, que recebe os dados através do
ipcMain.handle no arquivo main.js.

O service.js realiza as validações necessárias. Caso os dados
estejam corretos, o repositorio.js realiza a gravação no
arquivo contatos.json.

Por fim, o resultado retorna para a interface, que apresenta
uma mensagem ao usuário e atualiza a lista quando o cadastro
é realizado com sucesso.

## Regras de negócio

O sistema verifica se o nome foi preenchido, se o telefone
possui números e se já existe outro contato com o mesmo
telefone.

Para verificar telefones duplicados, são desconsiderados
espaços, parênteses, hífens e outros caracteres que não
sejam números.

Dessa forma, telefones iguais escritos com formatações
diferentes também são identificados.

## Armazenamento dos dados

Os contatos são armazenados localmente em um arquivo
chamado contatos.json.

A pasta de armazenamento é obtida através do método
app.getPath('userData') do Electron.

No Windows, o arquivo pode ser localizado em:

```text
%APPDATA%\agenda-de-contatos\contatos.json
```

O arquivo é criado automaticamente na primeira execução
e os contatos permanecem armazenados após o fechamento
do aplicativo.

## Menu e atalho de teclado

A aplicação possui um menu nativo com as opções Arquivo,
Editar e Exibir.

A opção Arquivo > Novo contato permite posicionar o cursor
no campo de nome.

Também é possível realizar essa ação utilizando o atalho
Ctrl + N no Windows ou Command + N no macOS.

## Testes automatizados

Os testes foram desenvolvidos utilizando os módulos
node:test e node:assert/strict.

Para executar os testes, utilize o comando:

```bash
npm test
```

Foram implementados cinco testes:

- Cadastro com nome vazio.
- Cadastro com nome contendo apenas espaços.
- Cadastro sem telefone.
- Tentativa de cadastro com telefone duplicado.
- Cadastro com dados válidos.

Os testes utilizam um repositório em memória para evitar
alterações nos contatos armazenados pelo aplicativo.

## Autor

Vitor Sâmile Silva Santos

## Disciplina

Programação Desktop

## Professor

Rainan Carneiro Araújo
# Sistema de Gerenciamento de Livros

Aplicação web desenvolvida para realizar o gerenciamento de uma coleção de livros, permitindo cadastrar, listar, atualizar e excluir registros por meio de operações CRUD (Create, Read, Update e Delete).

O projeto utiliza JavaScript no frontend, Node.js com Express no backend e integração com banco de dados SQL.

## Funcionalidades

- **Cadastrar livros:** permite registrar novos livros informando título, autor, ano de publicação e gênero.
- **Listar livros:** apresenta os livros cadastrados dinamicamente na interface.
- **Atualizar livros:** permite editar as informações de um livro já registrado.
- **Excluir livros:** possibilita remover registros da coleção.
- **Validação de dados:** verifica o preenchimento dos campos obrigatórios e a validade do ano informado.
- **Mensagens de feedback:** apresenta mensagens de sucesso ou erro durante as operações.

## Tecnologias utilizadas

### Frontend
- HTML5
- CSS3
- JavaScript
- Fetch API
- DOM (Document Object Model)
- ES Modules

### Backend
- Node.js
- Express.js
- API REST
- HTTP

### Banco de dados
- SQL

## Estrutura do projeto

```text
src/
├── server.js
├── routes.js
└── public/
    ├── index.html
    ├── styles/
    │   └── style.css
    └── scripts/
        └── scripts.js
```

A estrutura organiza os arquivos de acordo com suas responsabilidades:

- `server.js`: inicializa o servidor Express e registra as rotas da aplicação.
- `routes.js`: centraliza os caminhos dos endpoints utilizados pelo frontend.
- `index.html`: estrutura principal da interface.
- `style.css`: define a apresentação visual e a responsividade.
- `scripts.js`: controla os eventos da interface, manipula o DOM e realiza as requisições HTTP.

## Endpoints da API

| Método HTTP | Endpoint | Descrição |
|---|---|---|
| POST | `/createBook` | Cadastra um livro |
| GET | `/listBook` | Lista os livros |
| PUT | `/updateBook/:id` | Atualiza um livro |
| DELETE | `/deleteBook/:id` | Exclui um livro |

## Estrutura dos dados

Cada livro possui os seguintes atributos:

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | Inteiro | Identificador único do livro |
| `titulo` | String | Título da obra |
| `autor` | String | Nome do autor |
| `ano` | Inteiro | Ano de publicação |
| `genero` | String | Gênero literário |

Exemplo de objeto JSON:

```json
{
  "titulo": "Dom Casmurro",
  "autor": "Machado de Assis",
  "ano": 1899,
  "genero": "Romance"
}
```

## Funcionamento da aplicação

O frontend realiza a comunicação com o backend utilizando a Fetch API.

As operações seguem o fluxo:

1. O usuário interage com a interface.
2. O JavaScript captura os eventos e os dados dos campos.
3. Os dados são validados antes do envio.
4. A Fetch API realiza uma requisição HTTP para o endpoint correspondente.
5. O backend processa a solicitação e executa a operação necessária no banco de dados.
6. A aplicação recebe a resposta e atualiza a interface dinamicamente.

## Validação e tratamento de erros

A aplicação utiliza validações no frontend para evitar o envio de informações incompletas ou inválidas.

Também realiza verificações das respostas HTTP por meio da propriedade `response.ok`, permitindo identificar falhas nas requisições e apresentar mensagens ao usuário.

As regras de negócio devem ser verificadas também no backend, garantindo maior consistência e integridade dos dados.

## Como executar o projeto

### 1. Pré-requisitos

- Node.js instalado.
- Gerenciador de pacotes npm.
- Banco de dados SQL configurado.
- Dependências do projeto instaladas.

### 2. Instalação das dependências

Na pasta do projeto, execute:

```bash
npm install
```

### 3. Configuração

Configure a conexão com o banco de dados e as variáveis de ambiente necessárias, conforme a implementação do backend.

### 4. Inicialização do servidor

Execute o comando correspondente ao arquivo principal:

```bash
node src/server.js
```

### 5. Acesso à aplicação

Abra o navegador e acesse o endereço local configurado no servidor, por exemplo:

```text
http://localhost:3000
```

## Conceitos aplicados

Durante o desenvolvimento, foram utilizados conceitos importantes de desenvolvimento web:

- Manipulação do DOM.
- Eventos JavaScript.
- Funções assíncronas com `async/await`.
- Comunicação cliente-servidor.
- Requisições HTTP.
- API REST.
- Modularização com ES Modules.
- Manipulação de dados JSON.
- Operações CRUD.
- Consultas SQL.
- Organização e separação de responsabilidades.

## Objetivo educacional

O projeto tem como objetivo consolidar conhecimentos em desenvolvimento web, integração entre frontend e backend, manipulação de dados e construção de APIs REST.

Além disso, permite compreender na prática como uma aplicação web realiza operações de persistência de dados e atualiza sua interface de acordo com as respostas do servidor.

## Status do projeto

Concluído.

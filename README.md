# 🔐 Gestão de Perfil API

## 📌 Sobre o projeto

O **Gestão de Perfil API** é uma aplicação backend desenvolvida como projeto acadêmico para a faculdade, com o objetivo de criar uma solução para gerenciamento de usuários e perfis através de uma API REST.

O projeto foi desenvolvido utilizando **TypeScript**, aplicando conceitos de organização de código, separação de responsabilidades e boas práticas de desenvolvimento backend, buscando criar uma aplicação estruturada, escalável e de fácil manutenção.

---

## 🚀 Tecnologias utilizadas

### Backend

* ⚡ Node.js
* 📘 TypeScript
* 🚂 Express
* 🗄️ MySQL
* 🔄 Sequelize ORM
* 🔐 JWT para autenticação
* 🛠️ Git e GitHub

---

## ✨ Funcionalidades

### 👤 Gerenciamento de usuários

* Cadastro de usuários
* Consulta de usuários cadastrados
* Atualização de informações
* Remoção de usuários

### 🔑 Controle de perfil

* Criação e gerenciamento de perfis
* Associação de usuários aos seus respectivos perfis
* Controle de permissões de acesso

### 🛡️ Segurança e validações

* Validação de dados recebidos pela API
* Organização das regras de negócio
* Tratamento de erros
* Separação das responsabilidades da aplicação

---

## 🏗️ Arquitetura do projeto

A aplicação foi estruturada utilizando uma arquitetura baseada na separação de responsabilidades, organizando a aplicação em diferentes camadas:

```
src
│
├── controllers
│   └── Controle das requisições e respostas da API
│
├── services
│   └── Regras de negócio da aplicação
│
├── models
│   └── Estruturas e comunicação com o banco de dados
│
├── routes
│   └── Definição das rotas da aplicação
│
├── middlewares
│   └── Validações e controles intermediários
│
├── database
│   └── Configuração da conexão com o banco
│
└── server.ts
    └── Inicialização da aplicação
```

---

## ⚙️ Como executar o projeto

### Pré-requisitos

Antes de iniciar, tenha instalado:

* Node.js
* npm
* MySQL

---

### Clone o repositório

```bash
git clone URL_DO_REPOSITORIO
```

---

### Acesse o projeto

```bash
cd nome-do-projeto
```

---

### Instale as dependências

```bash
npm install
```

---

### Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
PORT=3000

DATABASE_HOST=localhost
DATABASE_PORT=3306
DATABASE_USER=root
DATABASE_PASSWORD=sua_senha
DATABASE_NAME=gestao_perfil

JWT_SECRET=sua_chave_secreta
```

---

### Execute a aplicação

Em modo desenvolvimento:

```bash
npm run dev
```

A API ficará disponível em:

```
http://localhost:3000
```

---

## 📚 Endpoints principais

| Método | Endpoint        | Descrição                       |
| ------ | --------------- | ------------------------------- |
| GET    | `/usuarios`     | Lista usuários cadastrados      |
| GET    | `/usuarios/:id` | Busca usuário por ID            |
| POST   | `/usuarios`     | Cadastra um usuário             |
| PUT    | `/usuarios/:id` | Atualiza informações do usuário |
| DELETE | `/usuarios/:id` | Remove um usuário               |

---

## 🧪 Testes da API

As requisições podem ser realizadas utilizando ferramentas como:

* Postman
* Insomnia

Fluxo de exemplo:

```
Criar usuário
      ↓
Definir perfil
      ↓
Consultar informações
      ↓
Atualizar dados
```

---

## 💡 Conceitos aplicados

Durante o desenvolvimento foram praticados:

* Desenvolvimento de API REST
* Tipagem estática com TypeScript
* Organização de projetos backend
* Modelagem e integração com banco de dados
* Uso de ORM com Sequelize
* Manipulação de requisições HTTP
* Estruturação de regras de negócio

---

## 🎓 Projeto acadêmico

Este projeto foi desenvolvido como parte das atividades da graduação em **Análise e Desenvolvimento de Sistemas (ADS)**, com o objetivo de aplicar conhecimentos de desenvolvimento backend, banco de dados e construção de APIs.

---

## 🔮 Próximas melhorias

* Implementação de testes automatizados
* Documentação com Swagger
* Melhorias no sistema de autenticação
* Deploy da aplicação
* Integração com uma aplicação frontend

---

## 👩‍💻 Desenvolvido por

**Rafaela Alves**

💻 Desenvolvedora Full Stack em formação



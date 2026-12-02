# 🚀 API RESTful - Gerenciamento de Pessoas

Projeto de desenvolvimento Back-End focado na construção de uma API RESTful utilizando **Node.js** e **Express**, com persistência de dados simulada via **JSON Server**.

Este projeto foi desenvolvido como requisito avaliativo para o curso de Análise e Desenvolvimento de Sistemas da Universidade Paranaense (UNIPAR).

## 🛠️ Tecnologias Utilizadas

* **Node.js & Express:** Construção do servidor, roteamento e middlewares.
* **JSON Server:** Simulação de banco de dados REST atuando na porta 3001.
* **Axios:** Cliente HTTP para comunicação interna entre o servidor Express e o JSON Server.
* **HTML5 & CSS3:** Interface estática desenvolvida para exibir as provas e logs de testes da API.
* **Bruno:** API Client utilizado para testar as requisições HTTP durante o desenvolvimento.

## 📁 Arquitetura do Projeto

O código foi estruturado focando na separação de responsabilidades e fácil manutenção:

* **`/controllers`**: Responsáveis por receber as requisições do cliente, chamar os serviços e devolver as respostas padronizadas em JSON.
* **`/services`**: Camada que contém a comunicação direta com a API externa (JSON Server) utilizando o Axios.
* **`/middlewares`**: Interceptadores de requisições.
* **`/routes`**: Mapeamento dos verbos HTTP e endpoints da aplicação.

## 🛡️ Middlewares Implementados

O projeto conta com três middlewares principais para garantir a segurança e rastreabilidade da aplicação:

1. **Logger Global (`log.middleware.js`):** Intercepta todas as requisições que chegam ao servidor e imprime no terminal a data, fuso horário local (Brasília), método HTTP e a URL acessada.
2. **Validador de Idade (`idade.middleware.js`):** Atua como um "guarda" nas rotas de Criação (POST) e Atualização (PUT). Bloqueia idades negativas ou superiores a 120 anos, retornando um erro `400 Bad Request`.
3. **Tratamento de Erros (`error.middleware.js`):** Um middleware global no final da esteira do Express para capturar falhas inesperadas do servidor, evitando o "crash" da aplicação e devolvendo um erro `500 Internal Server Error` amigável.

## 🔗 Endpoints da API (Porta 3000)

A aplicação cliente deve se comunicar **apenas com a porta 3000**. O Express gerencia a comunicação com o banco de dados (porta 3001) por debaixo dos panos.

| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/pessoas` | Retorna a lista de todas as pessoas cadastradas. |
| `GET` | `/pessoas/:id` | Retorna os dados de uma pessoa específica pelo ID. |
| `POST` | `/pessoas` | Cria um novo registro (Validação de idade aplicada). |
| `PUT` | `/pessoas/:id` | Atualiza os dados de uma pessoa (Validação de idade aplicada). |
| `DELETE` | `/pessoas/:id` | Remove o registro de uma pessoa. |

## 🚀 Como executar o projeto

Certifique-se de ter o Node.js instalado em sua máquina.

1. **Clone o repositório e instale as dependências:**
```bash
npm i express
npm i axios
npm i -D nodemon
npm i -D json-server
```

2. **Inicie o Banco de Dados (Terminal 1):**
É necessário rodar o JSON Server na porta 3001.
```bash
npm run server
```

3. **Inicie o Servidor Express (Terminal 2):**
Abra um novo terminal e inicie a API principal na porta 3000.
```bash
npm start
```

4. **Acesse as Provas de Teste:**
Abra o arquivo `index.html` no seu navegador ou abra a pasta img para visualizar as evidências de todos os testes de CRUD realizados com sucesso.

---
**Autor:** Thiago Pacheco dos Santos

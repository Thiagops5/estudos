# `api-node`

- **Data da aula:** 10/08/2026
- **Tema:** Primeira API REST com Express, Rotas, Query Params, Body e Testes no Bruno

## Sobre a aula
Criação do primeiro servidor HTTP com Express 5, recebendo dados via query string (`GET /ola?busca=...`) e corpo JSON (`POST /ola`), retornando códigos de status HTTP adequados, além da introdução ao cliente HTTP Bruno e ao conceito de middlewares.

## Conceitos trabalhados
- Criação de servidor com **Express** (`app.listen`, rotas `app.get` e `app.post`).
- Parsing de JSON com o middleware nativo `app.use(express.json())`.
- Leitura de **Query Parameters** (`req.query`) e **Request Body** (`req.body`).
- Retorno de status HTTP (`200 OK`, `400 Bad Request`) e validação simples de campos obrigatórios.
- Classificação dos tipos de middlewares (geral, de rota, de erro e de terceiros) e rascunho de middleware `x-request-id`.
- Testes de endpoints usando coleção do **Bruno** (`meu_primeiro_projeto/opencollection.yml`).

## O que foi aprendido
- Como levantar uma API REST básica em Node.js com Express.
- A diferença entre receber parâmetros pela URL (`req.query`) e pelo corpo da requisição (`req.body`).
- Como testar requisições HTTP utilizando o cliente Bruno.

## Tecnologias
- Node.js & Express 5
- Nodemon
- Bruno (OpenCollection)

## Como executar
```bash
npm install
npm start
```

---
[← Voltar para o índice de aulas](../README.md)

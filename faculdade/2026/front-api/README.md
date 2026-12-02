# `front-api`

- **Data da aula:** 18/08/2026
- **Tema:** Consumo de API REST com HTML + JavaScript Puro (`fetch`, DOM e Formulários)

## Sobre a aula
Construção de um frontend simples em HTML e JavaScript puro (Vanilla JS) que consome a API de pessoas (`http://localhost:3001/pessoa`, servida pelo `json-server` da aula `api-trabalho`), listando os registros na tela e permitindo cadastrar novas pessoas via formulário.

## Conceitos trabalhados
- **Requisições HTTP nativas com `fetch`:** `GET` para listar pessoas e `POST` com `headers: { 'Content-Type': 'application/json' }` e `JSON.stringify` para criar registros.
- **Manipulação do DOM:** seleção de elementos (`getElementById`), criação dinâmica (`createElement`, `appendChild`) e limpeza de container (`innerHTML = ''`).
- **Eventos de formulário:** interceptação de `submit` com `event.preventDefault()`, validação de campos obrigatórios e `form.reset()`.
- Atualização automática da listagem após cadastro bem-sucedido.

## O que foi aprendido
- Como conectar uma página HTML/JS pura a uma API REST usando `async/await` + `fetch`.
- Como verificar `response.ok` e tratar erros de requisição com `try/catch`.
- Como renderizar dados vindos de JSON dinamicamente no DOM.

## Tecnologias
- HTML5
- JavaScript (Vanilla JS / Fetch API)

## Como executar
1. Suba o `json-server` na porta `3001` (na pasta `api-trabalho`, rode `npm run server`).
2. Abra o arquivo `index.html` no navegador (ou via Live Server).

---
[← Voltar para o índice de aulas](../README.md)

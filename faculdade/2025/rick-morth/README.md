# `rick-morth`

- **Data da aula:** 05/11/2025
- **Tema:** Primeira Conexão com API Pública (Rick and Morty API) em JavaScript Puro

## Sobre a aula
Primeiro projeto consumindo uma API REST pública na prática (**Rick and Morty API**) com HTML, CSS e JavaScript puro (`fetch` + `async/await`). A aplicação exibe cards dos personagens, permite buscar por nome, navegar entre páginas e abrir uma tela de detalhes ao clicar em um card.

## Conceitos trabalhados
- **Consumo de API com `fetch` e `async/await`:** requisições `GET` para listagem (`/api/character`), busca por query string (`?name=...` com `encodeURIComponent`) e consulta individual por ID (`/api/character/:id`).
- **Tratamento de respostas e estados:** feedback de carregamento (`Carregando...`), tratamento específico para `404` (nenhum personagem encontrado) e `try/catch`.
- **Paginação dinâmica:** renderização de botões *Anterior* / *Próxima* usando os links `data.info.prev` e `data.info.next` retornados pela API.
- **Manipulação de DOM e navegação sem recarregar:** alternância entre a lista principal e a tela de detalhes com a classe `.hidden`, além de CSS responsivo (`@media`).

## Tecnologias
- HTML5
- CSS3 (Flexbox e Media Queries)
- JavaScript (Vanilla JS / Fetch API)

## Como executar
Abra o arquivo `index.html` diretamente no navegador (ou via Live Server).

---
[← Voltar para o índice de 2025](../README.md)

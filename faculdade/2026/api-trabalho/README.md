# `api-trabalho`

- **Data da aula:** 17/08/2026 e 18/08/2026
- **Tema:** Arquitetura em Camadas (Router, Controller e Service) + Axios + JSON Server

## Sobre a aula
Organização de uma API Express em camadas separadas para o recurso `pessoa` (`router`, `controller` e `service`), consumindo uma API simulada com `json-server` (`db.json` na porta `3001`) através de uma instância configurada do Axios.

## Conceitos trabalhados
- **Separação de responsabilidades:**
  - `pessoa.router.js`: definição de rotas REST (`/`, `/:id`) usando `express.Router()`.
  - `passoa.controller.js`: recebimento de `req`/`res`, validação de parâmetros (`req.params.id`) e tratamento de erros (`try/catch`).
  - `pessoa.service.js`: comunicação com a fonte de dados externa via Axios.
- **Instância reutilizável do Axios** (`api.js` com `baseURL` e `timeout`).
- **Mock de banco/API** usando `json-server --watch db.json --port 3001`.

## O que foi aprendido
- Como dividir uma API em camadas para manter o código organizado e escalável.
- Como usar `async/await` com `try/catch` em controllers e services assíncronos.
- Como simular uma API/banco de dados rapidamente durante o desenvolvimento usando `json-server`.

## Tecnologias
- Node.js & Express 5
- Axios
- JSON Server
- Nodemon

## Como executar
Em dois terminais separados:
```bash
# Terminal 1 — sobe o mock de dados na porta 3001
npm run server

# Terminal 2 — sobe a API Express na porta 3000
npm start
```

---
[← Voltar para o índice de aulas](../README.md)

# `middleware-api`

- **Data da aula:** 24/08/2026
- **Tema:** Middlewares Globais e de Rota no Express

## Sobre a aula
Prática focada na criação e encadeamento de middlewares personalizados no Express: um middleware global de logs de requisições e um middleware específico de validação de regra de negócio (maioridade) aplicado apenas na rota `/api/cadastro`.

## Conceitos trabalhados
- **Middleware global (`app.use`):** `logsMiddleware` registrando método, URL, data ISO e IP de toda requisição recebida.
- **Middleware de rota:** `maiorIdadeMiddleware` interceptando `POST /api/cadastro` antes do handler final.
- **Fluxo `next()` vs. bloqueio de requisição:** liberação do fluxo com `next()` ou bloqueio antecipado com status `403 Forbidden`.
- Ordem de execução de middlewares (registrar `express.json()` antes de middlewares que leem `req.body`).

## O que foi aprendido
- Como criar middlewares modulares em arquivos separados (`middlewares/logs.js`, `middlewares/maioridade.js`).
- A diferença prática entre aplicar um middleware para toda a API e aplicá-lo apenas em uma rota específica.
- Como interceptar e barrar requisições que não atendem a uma regra de negócio antes de chegar à lógica principal.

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

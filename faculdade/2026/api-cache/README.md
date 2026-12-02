# `api-cache`

- **Data da aula:** 08/06/2026
- **Tema:** Cache em APIs Node.js com Redis e Docker

## Sobre a aula
Implementação de cache utilizando Redis (subido via Docker Compose) em uma API Express que consulta a API pública de Rick and Morty com Axios, armazenando as respostas temporariamente para evitar requisições repetidas.

## Conceitos trabalhados
- **Padrão Cache-Aside:** buscar primeiro no Redis → se houver cache hit, retornar direto; se for cache miss, consultar a API externa e salvar o resultado no Redis.
- **TTL (Time To Live):** expiração automática de chaves com `client.setEx` (3600 segundos).
- **Invalidação de cache:** remoção manual de chaves específicas com `client.del` (`/clear/:id`).
- **Redis em Docker:** container `redis:7-alpine` com persistência AOF (`--appendonly yes`).

## O que foi aprendido
- Como integrar o Redis ao Node.js usando a biblioteca `redis` para acelerar respostas de APIs externas.
- Como serializar e desserializar objetos JSON para armazenamento em cache (`JSON.stringify` / `JSON.parse`).
- Como estruturar chaves de cache organizadas por namespace (ex: `personagem:${id}`) e invalidá-las quando necessário.

## Tecnologias
- Node.js & Express 5
- Redis (`redis` + Docker `redis:7-alpine`)
- Axios
- Nodemon

## Como executar
```bash
docker compose up -d
npm install
npm start
```

---
[← Voltar para o índice de aulas](../README.md)

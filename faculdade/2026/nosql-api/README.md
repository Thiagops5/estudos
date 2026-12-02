# `nosql-api`

- **Data da aula:** 01/12/2026
- **Tema:** API REST com Bancos NoSQL (MongoDB + Redis) no Express

## Sobre a aula
Construção de uma API em Node.js + Express combinando dois bancos NoSQL com papéis complementares: **MongoDB** para persistência de documentos (`posts` e `eventos`) e **Redis** para cache de rotas, contadores em tempo real (`incr`) e ranking de posts em alta com Sorted Sets (`zadd` / `zrevrange`).

## Conceitos trabalhados
- **Persistência NoSQL orientada a documentos (MongoDB):** conexão com `MongoClient`, consultas com `.find().limit(20).toArray()` e gravação de eventos com `.insertOne()`.
- **Middleware de cache transparente com Redis:** interceptação de `res.json` para salvar respostas no Redis com TTL (`setEx` de 300s) baseado em `req.originalUrl`.
- **Contadores e Rankings em memória (Redis):** incremento atômico de visualizações (`incr`) e ranking ordenado (`zadd` / `zrevrange ... WITHSCORES` em `trending_posts`).

## O que foi aprendido
- Como combinar diferentes bancos NoSQL (chave-valor + documentos) na mesma API conforme a característica de cada dado.
- Como implementar cache via middleware interceptando o método `res.json` do Express.
- Como criar sistemas de visualizações e *trending topics* usando estruturas nativas do Redis.

## Tecnologias
- Node.js & Express 5
- MongoDB (`mongodb`)
- Redis (`redis`)
- Nodemon

## Como executar
```bash
npm install
npm start
```
*(Requer instâncias locais de MongoDB na porta `27017` e Redis na porta `6379`.)*

---
[← Voltar para o índice de 2026](../README.md)

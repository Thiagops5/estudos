# `api-db`

- **Data da aula:** 15/09/2026
- **Tema:** API REST com Persistência em Banco de Dados usando Sequelize + SQLite

## Sobre a aula
Construção de uma API REST completa (CRUD de usuários) conectada a um banco de dados relacional SQLite utilizando o ORM Sequelize, definindo o model `User` e sincronizando automaticamente a tabela no banco local.

## Conceitos trabalhados
- **Conexão ORM com Sequelize:** configuração do dialeto `sqlite` e arquivo de armazenamento (`database-sequelize.db`) em `db.js`.
- **Definição de Models:** `models/User.js` com tipos (`INTEGER`, `STRING`), chave primária autoincremental (`primaryKey`, `autoIncrement`), `allowNull: false` e restrição `unique: true` em `email`.
- **Operações CRUD com Sequelize:** `User.create()`, `User.findAll()`, `User.findByPk()`, `User.update()` e `User.destroy()`.
- Códigos HTTP semânticos: `201 Created`, `200 OK`, `204 No Content`, `404 Not Found` e `400 Bad Request`.

## O que foi aprendido
- Como persistir dados de verdade em um banco SQLite usando um ORM em vez de armazenar apenas em memória.
- Como modelar tabelas e validações de banco via JavaScript com `db.define(...)` e `db.sync()`.
- Como implementar os 5 endpoints clássicos de um CRUD REST (`POST`, `GET`, `GET /:id`, `PUT /:id`, `DELETE /:id`).

## Tecnologias
- Node.js & Express 5
- Sequelize 6
- SQLite3
- Nodemon

## Como executar
```bash
npm install
npm start
```

---
[← Voltar para o índice de aulas](../README.md)

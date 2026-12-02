# `api-banco`

- **Data da aula:** 27/04/2026
- **Tema:** Inicialização de Projeto TypeScript + Prisma ORM v7 (PostgreSQL)

## Sobre a aula
Setup inicial de um projeto Node.js com TypeScript e Prisma ORM v7 configurado para PostgreSQL, explorando a estrutura do `prisma.config.ts`, `prisma/schema.prisma` e `tsconfig.json`.

## Conceitos trabalhados
- Configuração de projeto **Node.js + TypeScript** (`tsconfig.json` com `strict`, `module: nodenext`, `verbatimModuleSyntax`).
- Estrutura do **Prisma ORM v7** com arquivo `prisma.config.ts` e `schema.prisma`.
- Separação de configurações sensíveis via variáveis de ambiente (`DATABASE_URL` com `dotenv/config`).
- Definição de `generator client` com diretório customizado (`../generated/prisma`) e `datasource` PostgreSQL.

## O que foi aprendido
- Como inicializar um projeto Prisma moderno (v7) integrado com TypeScript.
- Como o Prisma lê a URL de conexão do banco de dados a partir do arquivo `.env` via `prisma.config.ts`.
- Organização inicial de um backend tipado antes de criar os models e migrations.

## Tecnologias
- Node.js
- TypeScript
- Prisma ORM v7 (configuração para PostgreSQL)

## Variáveis de ambiente
Copie `.envex` para `.env` e ajuste a `DATABASE_URL` do seu PostgreSQL:
```bash
cp .envex .env
```

---
[← Voltar para o índice de aulas](../README.md)

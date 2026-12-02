# `api-blog`

- **Data da aula:** 04/05/2026
- **Tema:** API REST com Express, TypeScript, Prisma ORM v7 (MariaDB/MySQL) e Migrations

## Sobre a aula
Construção de uma API REST de usuários e posts de blog usando Express + TypeScript + Prisma ORM v7 com adaptador MariaDB (`@prisma/adapter-mariadb`), modelagem relacional `1:N` e evolução do banco via migrations SQL.

## Conceitos trabalhados
- **Modelagem relacional no Prisma (`schema.prisma`):** entidades `User` e `Post` com chave estrangeira (`authorId` → `User.id`) e restrição `@unique` em `email`.
- **Migrations versionadas:** criação inicial (`20260505005401_init`) e alteração de schema (`20260512002320_add_password`).
- **CRUD completo com Prisma Client:** `create`, `findMany`, `findUnique`, `update` e `delete`.
- Execução de TypeScript em desenvolvimento com `tsx watch` e compilação com `tsc`.

## O que foi aprendido
- Como configurar o Prisma v7 com driver adapter (`PrismaMariaDb`) em um projeto ES Modules (`"type": "module"`).
- Como criar e aplicar migrations para versionar mudanças na estrutura das tabelas do banco de dados.
- Como expor operações de banco de dados através de rotas REST com Express e TypeScript.

## Tecnologias
- Node.js & TypeScript (`tsx`)
- Express 5
- Prisma ORM v7 + `@prisma/adapter-mariadb`
- MySQL / MariaDB
- dotenv

## Variáveis de ambiente
Copie `.envex` para `.env` e configure a `DATABASE_URL`:
```bash
cp .envex .env
```

## Como executar
```bash
npm install
npx prisma generate
npx prisma migrate deploy
npm run dev
```

---
[← Voltar para o índice de aulas](../README.md)

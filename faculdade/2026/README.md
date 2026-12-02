# Faculdade 2026 — Índice de Aulas

Repositório com todos os projetos, exercícios e trabalhos práticos desenvolvidos nas aulas ao longo de **2026** (UNIPAR — Análise e Desenvolvimento de Sistemas), cobrindo Backend (Node.js, Express, TypeScript, Prisma, Sequelize, MongoDB, Redis, Docker), Frontend (HTML/JS, React 19, Next.js 16, Tailwind CSS v4, Autenticação JWT) e Inteligência Artificial (MCP — Model Context Protocol).

## Cronograma de Aulas (2026)

| Data | Projeto | Tema / Conceitos Principais | `.envex` |
| :--- | :--- | :--- | :---: |
| **27/04/2026** | [`api-banco`](./api-banco/README.md) | Setup de projeto Node.js + TypeScript + Prisma ORM v7 (PostgreSQL) | [`.envex`](./api-banco/.envex) |
| **27/04/2026** | [`my-app`](./my-app/README.md) | Template Node.js + TypeScript com Jest, Supertest, Husky, Commitlint, Docker e CI | [`.envex`](./my-app/.envex) |
| **04/05/2026** | [`api-blog`](./api-blog/README.md) | API REST com Express, TypeScript, Prisma ORM v7 (MariaDB/MySQL) e Migrations | [`.envex`](./api-blog/.envex) |
| **16/05/2026** | [`Lesson`](./Lesson/README.md) | Landing Page responsiva em HTML, CSS (Dark Mode / Glassmorphism) e JS | — |
| **08/06/2026** | [`api-cache`](./api-cache/README.md) | Cache-Aside com Redis + Docker em API Express consumindo Rick and Morty API | — |
| **03/08/2026** | [`projeto-js`](./projeto-js/README.md) | Inicialização de projeto Node.js (CommonJS, `package.json` e Nodemon) | — |
| **10/08/2026** | [`api-node`](./api-node/README.md) | Primeira API Express (`GET`, `POST`, `req.query`, `req.body`, Bruno e introdução a middlewares) | — |
| **17/08/2026 e 18/08/2026** | [`api-trabalho`](./api-trabalho/README.md) | Arquitetura em camadas (Router, Controller e Service) + Axios + JSON Server | — |
| **18/08/2026** | [`front-api`](./front-api/README.md) | Consumo de API REST com HTML + Vanilla JS (`fetch`, DOM e formulários) | — |
| **18/08/2026** | [`api-server`](./api-server/README.md) | Versão full-stack integrando API Express + JSON Server + frontend com Axios | — |
| **24/08/2026** | [`middleware-api`](./middleware-api/README.md) | Middlewares globais (`logs`) e de rota (`maioridade`) no Express | — |
| **25/08/2026** | [`meu-app`](./meu-app/README.md) | Introdução ao React 19 + Vite: componentes, `props`, `children` e `useState` | — |
| **25/08/2026** | [`escrita-com-api`](./escrita-com-api/README.md) | Trabalho de consumo da API JSONPlaceholder com Axios e Vanilla JS | — |
| **25/08/2026** | [`api-crud-express`](./api-crud-express/README.md) | Trabalho avaliativo: API RESTful completa com middlewares de log, idade e erro | [`.envex`](./api-crud-express/.envex) |
| **31/08/2026** | [`api-md`](./api-md/README.md) | Middlewares avançados (`req.requestTime`, medição de tempo e `router.use` no `/admin`) | — |
| **01/09/2026** | [`app-react`](./app-react/README.md) | React: listas com `.map()`, renderização condicional e componente `Tabs` | — |
| **09/09/2026** | [`app-api`](./app-api/README.md) | Consumo de API pública em React com `useEffect`, Axios, paginação e Tailwind CSS v4 | — |
| **15/09/2026** | [`api-db`](./api-db/README.md) | CRUD REST com persistência em banco SQLite usando Sequelize ORM | — |
| **06/10/2026** | [`app-next`](./app-next/README.md) | Introdução ao Next.js 16 (App Router, Server Components, `layout.tsx`, `loading.tsx`) | — |
| **20/10/2026** | [`app-login-jwt`](./app-login-jwt/README.md) | Login JWT no Next.js 16 com Server Actions, cookies `httpOnly`, `useActionState` e `proxy.ts` | [`.envex`](./app-login-jwt/.envex) |
| **27/10/2026** | [`app-novo`](./app-novo/README.md) | Layout de Dashboard no Next.js 16 com sidebar retrátil, `react-icons` e rota ativa (`usePathname`) | — |
| **03/11/2026** | [`mcp-server`](./mcp-server/README.md) | Servidor MCP (Model Context Protocol) via `stdio` com Zod, Sequelize e SQLite | — |
| **03/11/2026** | [`client-mcp`](./client-mcp/README.md) | Configuração de cliente MCP no VS Code (`.vscode/mcp.json`) | — |
| **01/12/2026** | [`nosql-api`](./nosql-api/README.md) | API Express com bancos NoSQL: MongoDB (documentos) + Redis (cache, views e ranking) | — |

---

## Projetos Maiores de 2026 (Repositórios Próprios)

Projetos completos desenvolvidos ao longo de 2026 mantidos em repositórios dedicados no GitHub:

- 🔐 **[`jwt-api`](https://github.com/Thiagops5/jwt-api)** & **[`jwt-app`](https://github.com/Thiagops5/jwt-app)** — Sistema de Biblioteca full-stack com Express, Sequelize, JWT (refresh token / logout list) e Next.js 16.
- 🌱 **[`agro-nezer`](https://github.com/Thiagops5/agro-nezer)** — Plataforma full-stack de gestão agrícola (Express, PostgreSQL/Sequelize, S3, Multer/Sharp e Next.js 16).
- 📊 **[`aulas-analise-de-dados-com-py`](https://github.com/Thiagops5/aulas-analise-de-dados-com-py)** — Notebooks em Python voltados para Análise de Dados.

---

## Como usar os arquivos `.envex`

Nos projetos que utilizam variáveis de ambiente (`api-banco`, `api-blog`, `api-crud-express`, `app-login-jwt` e `my-app`), copie o arquivo de exemplo antes de executar:

```bash
cp .envex .env
```

---
[← Voltar para o README geral de Estudos](../../README.md)

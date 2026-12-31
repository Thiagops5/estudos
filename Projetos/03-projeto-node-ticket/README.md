# 🎫 Support Tickets API — Node.js Puro

API REST completa de **gerenciamento de tickets de suporte técnico** construída **100% com Node.js puro** (sem Express ou frameworks externos), com persistência em arquivo JSON (`db.json`), filtros por *query params*, parâmetros dinâmicos de rota com Regex e CRUD completo.

---

## ⚙️ Funcionalidades e Rotas

| Método | Rota | Descrição | Controller |
| :---: | :--- | :--- | :--- |
| **POST** | `/tickets` | Cria um novo ticket com `id` (`crypto.randomUUID()`), `status: "open"`, `created_at` e `updated_at` | [`create.js`](./src/controllers/tickets/create.js) |
| **GET** | `/tickets` | Lista todos os tickets; aceita filtro opcional por query (ex: `/tickets?status=closed`) | [`index.js`](./src/controllers/tickets/index.js) |
| **PUT** | `/tickets/:id` | Atualiza `equipment`, `description` e `updated_at` de um ticket | [`update.js`](./src/controllers/tickets/update.js) |
| **PATCH** | `/tickets/:id/close` | Fecha o ticket (`status: "closed"`) e adiciona o campo `solution` enviado no corpo | [`updateStatus.js`](./src/controllers/tickets/updateStatus.js) |
| **DELETE** | `/tickets/:id` | Remove um ticket pelo `:id` | [`remove.js`](./src/controllers/tickets/remove.js) |

---

## 🧠 Conceitos Aprendidos e Aplicados

1. **Servidor HTTP Nativo (`node:http`) & ES Modules:**
   - Uso de `"type": "module"` no `package.json` e `--watch` para reiniciar o servidor automaticamente.
2. **Streams, Buffers e Middlewares (`jsonHandler.js`):**
   - Leitura do corpo da requisição em pedaços (*chunks*) com `for await (const chunk of req)`, junção com `Buffer.concat()` e `JSON.parse()` protegido por `try / catch`.
3. **Roteamento Dinâmico com Regex (`parseRoutePath.js` & `routeHendler.js`):**
   - Conversão de rotas como `/tickets/:id` em `RegExp` com grupos nomeados (`(?<id>...)` e `(?<query>...)`) para extrair `req.params` e `req.query`.
   - Injeção de dependências via objeto único `controller({ req, res, database })`, permitindo desestruturar apenas o necessário em cada controller.
4. **Banco de Dados em Arquivo JSON (`database.js` & `db.json`):**
   - Classe `Database` usando campo privado (`#database`), `fs/promises` (`readFile` / `writeFile`) e `new URL("db.json", import.meta.url)` para persistir os dados no disco.
   - Métodos `insert`, `select` (com filtro dinâmico via `Object.entries(filters).some(...)`), `update` (usando *spread* `{ ...registroAtual, ...data }`, o que permite adicionar campos novos como `solution` dinamicamente) e `delete` (via `findIndex` + `splice`).
5. **Controllers Separados por Ação:**
   - Cada operação do CRUD em seu próprio arquivo dentro de `src/controllers/tickets/`.

---

## ▶️ Como Executar

```bash
cd Projetos/03-projeto-node-ticket
npm run dev
```

O servidor iniciará na porta **`3333`** (`http://localhost:3333`). Teste as rotas usando **Insomnia**, **Postman** ou **Bruno**.

---

[← Voltar para o README geral de Estudos](../../README.md)

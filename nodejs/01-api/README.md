# 🚀 01-api — Fundamentos de API REST com Node.js Puro

Primeira aula prática de **Node.js**, construindo uma API REST do zero **sem nenhum framework** (sem Express ou Fastify), utilizando apenas o módulo nativo `node:http` para entender como o servidor funciona por baixo dos panos.

---

## 🧠 O que foi aprendido nesta aula

### 1. Servidor HTTP Nativo e ES Modules
- Uso do módulo nativo `node:http` (`http.createServer(...)`) ouvindo na porta `3333`.
- Configuração de `"type": "module"` no [`package.json`](./package.json) para trabalhar com `import` / `export` (ES Modules) — exigindo a extensão `.js` nos imports locais.
- Uso da flag nativa `--watch` (`node --watch src/server.js`) no script `npm run dev` para reiniciar o servidor automaticamente ao salvar arquivos (sem precisar do Nodemon).

### 2. Streams, Buffers e Body em JSON ([`src/middlewares/jsonHandler.js`](./src/middlewares/jsonHandler.js))
- No Node.js puro, o corpo da requisição (`req.body`) **não vem pronto** — os dados chegam aos poucos em pedaços (*chunks* / *Streams*).
- O middleware `jsonBodyHandler` lê cada pedaço com `for await (const chunk of req)`, junta tudo com `Buffer.concat(buffers).toString()` e converte para objeto JavaScript com `JSON.parse(...)` dentro de um `try / catch` (definindo `null` se não houver JSON).
- Define o cabeçalho padrão da resposta: `res.setHeader("Content-Type", "application/json")`.

### 3. Roteamento e Middlewares ([`src/routes.js`](./src/routes.js) e [`src/middlewares/routerHandler.js`](./src/middlewares/routerHandler.js))
- Separação das rotas em um array de objetos com `method`, `path` e `controller(req, res)`.
- O `routerHandler` procura a rota correspondente ao método HTTP (`req.method`) e à URL (`req.url`).
- Uso de **Status Codes HTTP**: `201` (Created) no `POST /products` e `404` (Not Found) quando nenhuma rota corresponde.

### 4. Parâmetros Dinâmicos de Rota com Regex ([`src/utils/parseRouterPath.js`](./src/utils/parseRouterPath.js))
- Transformação de caminhos com parâmetros (ex: `/products/:id`) em Expressões Regulares (`RegExp`) usando grupos nomeados (`(?<id>...)`).
- Extração automática dos parâmetros em `req.params` usando `req.url.match(route.path)` e `routeParams.groups`, permitindo acessar `req.params.id` no controller do `DELETE /products/:id`.

---

## 📁 Estrutura da Aula

```text
01-api/
├── package.json
└── src/
    ├── server.js                      # Criação do servidor HTTP e pipeline de middlewares
    ├── routes.js                      # Definição das rotas (GET, POST, DELETE)
    ├── middlewares/
    │   ├── jsonHandler.js             # Leitura de Streams/Buffers e parse de JSON
    │   └── routerHandler.js           # Busca de rotas, extração de req.params e 404
    └── utils/
        └── parseRouterPath.js         # Conversão de rotas com :param para RegExp
```

---

## 🔌 Rotas Disponíveis

| Método | Rota | Descrição | Retorno |
| :---: | :--- | :--- | :--- |
| **GET** | `/products` | Lista de produtos | `"Lista de produtos"` (`200`) |
| **POST** | `/products` | Recebe e devolve o JSON enviado no corpo | JSON do `req.body` (`201`) |
| **DELETE** | `/products/:id` | Captura o parâmetro dinâmico `:id` da URL | `"Produto deletado com ID: <id>"` |

---

## ▶️ Como Executar

Entre na pasta `nodejs/01-api` e inicie o servidor em modo de desenvolvimento:

```bash
cd nodejs/01-api
npm run dev
```

O servidor ficará rodando em **`http://localhost:3333`**. Você pode testar as rotas usando **Insomnia**, **Postman**, **Thunder Client** ou `curl`.

---

[← Voltar para o índice de Node.js](../README.md) · [← Voltar para o README geral](../../README.md)

# `mcp-server`

- **Data da aula:** 03/11/2026
- **Tema:** Criação de Servidor MCP (Model Context Protocol) com Node.js, Zod e SQLite

## Sobre a aula
Desenvolvimento de um servidor **MCP (Model Context Protocol)** que se comunica via `stdio`, conectado a um banco SQLite via Sequelize, expondo ferramentas (`tools`) validadas com Zod para que agentes de IA possam consultar e cadastrar produtos diretamente no banco de dados.

## Conceitos trabalhados
- **Protocolo MCP (`@modelcontextprotocol/sdk`):** criação de instância `McpServer` e transporte `StdioServerTransport`.
- **Registro de Tools (`server.registerTool`):**
  - `listar_produtos`: lista produtos com filtro opcional por categoria.
  - `cadastrar_produto`: valida entrada e insere novo produto na tabela.
- **Validação de schemas com Zod:** definição de tipos, descrições (`.describe()`), valores mínimos e defaults para que a IA saiba como chamar cada ferramenta.
- **Cuidados com `stdio` no MCP:** desativação do `logging` do Sequelize (`logging: false`) e uso de `console.error` para logs, evitando poluir o canal `stdout` usado pelo protocolo JSON-RPC.
- Seed inicial automático do banco em `initDb.js`.

## O que foi aprendido
- Como criar ferramentas reais (MCP tools) que permitem a modelos de IA interagir com bancos de dados locais.
- A importância de manter o `stdout` limpo em servidores MCP baseados em `stdio`.
- Como testar e inspecionar servidores MCP utilizando o `@modelcontextprotocol/inspector`.

## Tecnologias
- Node.js (ES Modules)
- `@modelcontextprotocol/sdk`
- Zod
- Sequelize + SQLite3

## Como executar
```bash
npm install
npm test
```

---
[← Voltar para o índice de aulas](../README.md)

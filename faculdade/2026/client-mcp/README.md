# `client-mcp`

- **Data da aula:** 03/11/2026
- **Tema:** Configuração de Cliente MCP no VS Code (`.vscode/mcp.json`)

## Sobre a aula
Configuração do lado cliente no VS Code para conectar o editor/agente de IA ao servidor MCP local criado na aula [`mcp-server`](../mcp-server/README.md), declarando o servidor no arquivo `.vscode/mcp.json`.

## Conceitos trabalhados
- Arquivo de configuração `.vscode/mcp.json` para descoberta de servidores MCP no workspace.
- Definição de servidor com transporte `"type": "stdio"`, comando `"node"` e argumento apontando para o script `server.js`.
- Integração cliente ↔ servidor MCP dentro do ambiente de desenvolvimento.

## O que foi aprendido
- Como registrar um servidor MCP customizado no VS Code para que assistentes de IA descubram e executem suas ferramentas automaticamente.
- Como funciona a comunicação entre o cliente MCP (editor) e o servidor MCP (processo Node via `stdio`).

## Tecnologias
- VS Code (MCP Client)
- JSON (`.vscode/mcp.json`)
- Node.js (`stdio`)

---
[← Voltar para o índice de aulas](../README.md)

# `my-app`

- **Data da aula:** 27/04/2026
- **Tema:** Template Profissional de Projeto Node.js + TypeScript (Testes, Lint, Docker e CI)

## Sobre a aula
Estruturação de um projeto Node.js + TypeScript seguindo práticas de engenharia de software de produção: servidor HTTP nativo (`http`), testes automatizados, padronização de código e commits, containerização multi-stage e pipeline de CI.

## Conceitos trabalhados
- Servidor HTTP nativo do Node.js com TypeScript (`src/main.ts`) e configuração via `dotenv` (`src/config.ts`).
- **Testes automatizados** com Jest e Supertest (`src/main.spec.ts`).
- **Qualidade de código e padronização:** ESLint, Prettier, EditorConfig, Husky (`pre-commit`, `commit-msg`), Commitlint e Lint-staged.
- **Containerização e automação:** Dockerfile multi-stage com imagem `distroless`, Docker Compose de desenvolvimento, `Makefile` e GitHub Actions (`.github/workflows/ci.yml`).

## O que foi aprendido
- Como estruturar um repositório Node/TS pronto para trabalho em equipe com validação automática antes de cada commit.
- Como escrever testes de integração de endpoints HTTP usando Supertest + Jest.
- Como criar imagens Docker otimizadas com build em múltiplos estágios (builder + distroless) e pipelines de integração contínua.

## Tecnologias
- Node.js & TypeScript
- Jest & Supertest
- ESLint, Prettier, Husky, Commitlint, Lint-staged
- Docker, Docker Compose, GitHub Actions, Makefile

## Variáveis de ambiente
Copie `.envex` para `.env` e ajuste a porta se necessário:
```bash
cp .envex .env
```

## Como executar
```bash
npm install
npm run start:dev
npm test
```

---
[← Voltar para o índice de aulas](../README.md)

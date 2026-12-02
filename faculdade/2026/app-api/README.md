# `app-api`

- **Data da aula:** 09/09/2026
- **Tema:** Consumo de API Pública em React com `useEffect`, Axios, Paginação e Tailwind CSS v4

## Sobre a aula
Aplicação React + Vite estilizada com Tailwind CSS v4 que consome a API pública de Rick and Morty usando Axios, exibindo os personagens em um grid responsivo de cards (`PersonagemCard`) com estado de carregamento (`loading`) e paginação (`Previous` / `Next`).

## Conceitos trabalhados
- **Efeitos colaterais com `useEffect`:** busca assíncrona de dados disparada sempre que o estado `page` muda (`[page]` no array de dependências).
- **Gerenciamento de múltiplos estados (`useState`):** lista de `personagens`, número da `page` atual e indicador booleano `loading` com bloco `finally`.
- **Instância Axios configurada:** `src/utils/api.js` com `baseURL` centralizada.
- **Paginação controlada:** uso de `Math.max` / `Math.min` e desabilitação de botões nos limites (`page === 1` e `page === maxPages`).
- **Layout responsivo com Tailwind v4:** grid de 1 a 4 colunas (`grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4`).

## O que foi aprendido
- Como integrar chamadas assíncronas a APIs externas no ciclo de vida de componentes React usando `useEffect`.
- Como controlar feedback visual de carregamento (`loading`) e paginação controlada por estado.
- Como organizar uma aplicação React em `components/`, `pages/` e `utils/`.

## Tecnologias
- React 19 & Vite 8
- Axios
- Tailwind CSS v4 (`@tailwindcss/vite`)

## Como executar
```bash
npm install
npm run dev
```

---
[← Voltar para o índice de aulas](../README.md)

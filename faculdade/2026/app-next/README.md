# `app-next`

- **Data da aula:** 06/10/2026
- **Tema:** Introdução ao Next.js 16 (App Router, Server Components, Layouts e Loading)

## Sobre a aula
Primeiro projeto com Next.js 16 usando App Router, React 19, TypeScript e Tailwind CSS v4 (com Turbopack). Exploração de rotas baseadas em arquivos (`/blog`, `/blog/[slug]`), layouts aninhados, estados de carregamento (`loading.tsx`) e busca de dados direto em Server Components.

## Conceitos trabalhados
- **App Router (roteamento por pastas):** `app/page.tsx`, `app/blog/page.jsx` e rota dinâmica `app/blog/[slug]`.
- **Server Components assíncronos:** busca de posts na API JSONPlaceholder usando `async/await` + `fetch` diretamente no componente de página.
- **Arquivos especiais do Next.js:** `layout.tsx` (raiz e aninhado em `/blog`) e `loading.tsx` (fallback automático via Suspense).
- Otimização de fontes (`next/font/google` com `Geist`) e imagens (`next/image`), além de `cacheComponents` e `partialPrefetching` no `next.config.ts`.

## O que foi aprendido
- Como funciona o roteamento baseado em sistema de arquivos no Next.js App Router.
- Como buscar dados no servidor diretamente em um Server Component sem precisar de `useEffect`.
- Como compartilhar estrutura visual entre subpáginas com `layout.tsx` e exibir estado de carregamento com `loading.tsx`.

## Tecnologias
- Next.js 16 (App Router + Turbopack)
- React 19 & TypeScript
- Tailwind CSS v4

## Como executar
```bash
npm install
npm run dev
```

---
[← Voltar para o índice de aulas](../README.md)

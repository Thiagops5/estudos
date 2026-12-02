# `app-novo`

- **Data da aula:** 27/10/2026
- **Tema:** Layout de Dashboard no Next.js 16 com Sidebar Retrátil, Ícones e Estado de Rota Ativa

## Sobre a aula
Criação da estrutura visual de um painel administrativo (Dashboard) em Next.js 16 + Tailwind CSS v4, com cabeçalho fixo (`Header`), menu lateral expansível no hover (`Menu`), itens de navegação com destaque automático da rota ativa (`MenuItem`) e rotas aninhadas (`/dashboard` e `/dashboard/personagens`).

## Conceitos trabalhados
- **Separação entre Server Components e Client Components:** `Header` e `Menu` no servidor; `MenuItem` com `'use client'` apenas onde é necessário usar o hook `usePathname()`.
- **Detecção de rota ativa:** normalização de URLs e verificação de rota atual/subrotas em `MenuItem.tsx` com `aria-current="page"` para acessibilidade.
- **UI com Tailwind CSS v4:** `sticky`, `calc(100dvh-4rem)`, animações de transição com `group` / `group-hover` para expandir a sidebar de `w-16` para `w-64`.
- **Ícones dinâmicos (`react-icons`):** troca entre ícone contornado (`icon`) e preenchido (`activeIcon`) conforme o estado ativo.

## O que foi aprendido
- Como combinar layouts globais (`app/layout.tsx`) e layouts específicos de seção (`app/dashboard/layout.tsx`).
- Como isolar `'use client'` apenas nos componentes interativos menores (como `MenuItem`), mantendo o restante como Server Component.
- Como construir uma sidebar animada e acessível usando utilitários do Tailwind e `next/link`.

## Tecnologias
- Next.js 16 & React 19
- TypeScript
- Tailwind CSS v4
- `react-icons`

## Como executar
```bash
npm install
npm run dev
```

---
[← Voltar para o índice de aulas](../README.md)

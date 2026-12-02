# `app-login-jwt`

- **Data da aula:** 20/10/2026
- **Tema:** Autenticação JWT no Next.js 16 com Server Actions, Cookies `httpOnly` e Proteção de Rotas (`proxy.ts`)

## Sobre a aula
Implementação do fluxo de login com JWT em uma aplicação Next.js 16: formulário conectado a uma Server Action via `useActionState`, chamada à API de autenticação com Axios, armazenamento seguro do token em cookie `httpOnly`, proteção da rota `/dashboard` com `proxy.ts` e envio do token `Bearer` em requisições autenticadas.

## Conceitos trabalhados
- **Server Actions (`'use server'`):** `actions/login.ts` recebendo `FormData`, autenticando em `/auth/login` e gravando o JWT no servidor.
- **Cookies seguros (`next/headers`):** `cookieStore.set('token', ...)` com `httpOnly: true`, `sameSite: 'lax'`, `secure` em produção e `maxAge` de 15 minutos.
- **Hook `useActionState` (React 19):** controle de estado de erro e `isPending` (desabilitar botão durante envio) em `app/page.tsx`.
- **Proteção de rotas no Next.js 16 (`proxy.ts`):** verificação da existência do cookie `token` no matcher `/dashboard/:path*` com redirecionamento para `/`.
- **Consumo autenticado no servidor:** envio do header `Authorization: Bearer <token>` em `app/dashboard/page.tsx`.

## O que foi aprendido
- Por que guardar o JWT em cookie `httpOnly` no servidor é mais seguro do que `localStorage` no navegador.
- Como integrar formulários React 19 (`useActionState`) com Server Actions do Next.js.
- Como proteger rotas privadas interceptando requisições antes da renderização da página.

## Tecnologias
- Next.js 16 & React 19
- TypeScript
- Axios
- Tailwind CSS v4

## Variáveis de ambiente
Copie `.envex` para `.env` e informe a URL da sua API de autenticação:
```bash
cp .envex .env
```

## Como executar
```bash
npm install
npm run dev
```

---
[← Voltar para o índice de aulas](../README.md)

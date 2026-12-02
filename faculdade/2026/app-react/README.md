# `app-react`

- **Data da aula:** 01/09/2026
- **Tema:** React: Listas com `.map()`, Renderização Condicional e Componente de Abas (`Tabs`)

## Sobre a aula
Construção de um componente interativo de abas (`Tabs.jsx`) dentro de uma página container (`Home.page.jsx`), praticando renderização de listas com `key`, alternância de aba ativa via `useState`, classes CSS dinâmicas e renderização condicional.

## Conceitos trabalhados
- **Estrutura de pastas em React:** separação entre `src/pages` (`Home.page.jsx`) e `src/components` (`Tabs.jsx`).
- **Renderização de listas:** uso de `.map()` com a prop obrigatória `key` para renderizar botões de navegação e conteúdos.
- **Renderização condicional:** exibição apenas do conteúdo da aba ativa (`tab.key === activeTab && <div>...</div>`).
- **Estilização condicional:** aplicação dinâmica da classe `"active"` no botão selecionado.

## O que foi aprendido
- Como criar componentes de UI reutilizáveis orientados a dados (recebendo um array `tabs` via `props`).
- Como controlar qual seção da interface está visível usando estado (`activeTab` / `setActiveTab`).
- Como combinar composição (`Home` envolvendo `Tabs` via `children`) com estado local.

## Tecnologias
- React 19
- Vite 8
- JavaScript (JSX) & CSS

## Como executar
```bash
npm install
npm run dev
```

---
[← Voltar para o índice de aulas](../README.md)

# 💸 Refund — Controle de Despesas e Reembolso

Aplicação web para **cadastro, listagem, cálculo automático de totais e remoção de despesas** para reembolso, desenvolvida como projeto prático de consolidação dos **Módulos 01 e 02 de JavaScript** aplicados ao **DOM**.

> **Contexto do exercício:** a interface em HTML ([`index.html`](./index.html)) e a estilização em CSS ([`styles.css`](./styles.css)) serviram como base visual; toda a lógica de máscara monetária, criação dinâmica de elementos no DOM, cálculo de totais, delegação de eventos e tratamento de erros em [`script.js`](./script.js) foi implementada em JavaScript puro.

---

## ⚙️ Funcionalidades

- **Máscara monetária em tempo real (`oninput`):** aceita apenas dígitos, converte para centavos e formata automaticamente no padrão brasileiro (`R$ 0,00`).
- **Cadastro de despesas (`onsubmit`):** captura nome, categoria (com ícone dinâmico `.svg`) e valor, criando o item na lista sem recarregar a página.
- **Cálculo automático de quantidade e total (`updateTotals`):** percorre os itens da lista (`ul`), soma os valores e atualiza o contador (`despesa` / `despesas`) e o total formatado em Reais.
- **Remoção por delegação de eventos:** identifica cliques no ícone `.remove-icon`, remove o `<li>` pai via `.closest(".expense")` e recalcula os totais.
- **Tratamento de erros:** operações críticas protegidas com `try / catch` e validação com `isNaN()`.

---

## 🧠 Estrutura do JavaScript ([`script.js`](./script.js))

| Bloco / Função | Responsabilidade | Conceitos Aplicados |
| :--- | :--- | :--- |
| **Seletores do DOM** | Captura `form`, `amount`, `expense`, `category`, `expenseList`, `expensesQuantity` e `expenseTotal` | `querySelector`, `getElementById` |
| **`amount.oninput`** | Remove não-dígitos com `/\D/g`, divide por `100` e aplica `formatCurrencyBRL` | Eventos, Regex, conversão numérica |
| **`formatCurrencyBRL(value)`** | Formata números para moeda brasileira (`R$`) | `toLocaleString("pt-BR", ...)` |
| **`form.onsubmit`** | Previne reload, monta o objeto `newExpense` (com `id` via timestamp) e chama `expenseAdd` | `preventDefault()`, Objetos, `Date` |
| **`expenseAdd(newExpense)`** | Cria `<li>`, ícone, nome, categoria, valor e botão de remover dinamicamente, depois chama `updateTotals()` | `createElement`, `append`, `try / catch` |
| **`updateTotals()`** | Percorre `expenseList.children`, limpa e soma os valores, e atualiza quantidade e total | `for`, `parseFloat`, `isNaN`, ternário |
| **`expenseList` (`click`)** | Delegação de evento para remover o item clicado e atualizar os totais | `addEventListener`, `closest()`, `remove()` |

---

## 🚀 Como Executar

1. Abra o arquivo [`index.html`](./index.html) diretamente no navegador, ou
2. Utilize a extensão **Live Server** no VS Code para visualizar com recarregamento automático.

---

[← Voltar para o README geral de Estudos](../../README.md)

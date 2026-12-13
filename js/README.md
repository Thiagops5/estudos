# ⚡ JavaScript — Fundamentos da Linguagem

Repositório de estudos práticos focados nos fundamentos do **JavaScript**, cobrindo variáveis, tipagem dinâmica, conversões, operadores, estruturas de controle, funções (tradicionais, anônimas, arrow functions, callbacks e JSDoc), boas práticas de Clean Code e tratamento de erros.

---

## 📋 Índice de Aulas

| # | Arquivo | Tema Principal | Conceitos Abordados |
| :-: | :--- | :--- | :--- |
| **01** | [`001.js`](./001.js) | Variáveis e Escopo | `var`, `let` e `const`, escopo de bloco, *hoisting*, *case sensitivity* e convenção `camelCase` |
| **02** | [`002-tipos-dados.js`](./002-tipos-dados.js) | Tipos de Dados | Tipagem dinâmica, tipos primitivos (`string`, `number`, `boolean`, `null`, `undefined`), `typeof`, aspas e nota técnica comparando tipagem no JS vs. PostgreSQL/Sequelize/NestJS |
| **03** | [`003-tamplate-literals.js`](./003-tamplate-literals.js) | Template Literals | Concatenação com `+` vs. interpolação de strings com crases (`` `${variavel}` ``) e múltiplos parâmetros no `console.log` |
| **04** | [`004-conversao-coercao.js`](./004-conversao-coercao.js) | Conversão e Coerção | Conversão explícita (`Number()`, `String()`, `.toString()`, `Boolean()`) vs. coerção implícita de tipos pelo motor JS |
| **05** | [`005-igual-diferente.js`](./005-igual-diferente.js) | Operadores de Comparação | Igualdade/desigualdade abstrata (`==`, `!=`) vs. igualdade/desigualdade estrita (`===`, `!==`) |
| **06** | [`006-operadores-logicos.js`](./006-operadores-logicos.js) | Operadores Lógicos | Operadores `&&` (AND), `||` (OR), `!` (NOT) e combinação de expressões booleanas |
| **07** | [`007-ternario.js`](./007-ternario.js) | Operador Ternário | Condicional inline em 3 etapas (`condicao ? verdadeiro : falso`) |
| **08** | [`008-falsy-truthy.js`](./008-falsy-truthy.js) | Falsy e Truthy | Valores avaliados como falsos (`false`, `0`, `-0`, `""`, `null`, `undefined`, `NaN`) e verdadeiros (`true`, `1`, strings não vazias, `{}`, `[]`) |
| **09** | [`009-if-else.js`](./009-if-else.js) | Condicionais e Clean Code | `if`, `else`, `else if`, `switch / case`, cuidado com `if` sem chaves e boas práticas de refatoração (*Early Return*, funções auxiliares e *Lookup Tables*) |
| **10** | [`00010-try.js`](./00010-try.js) | Tratamento de Erros | Captura e tratamento controlado de exceções em tempo de execução com `try / catch` |
| **11** | [`00011-funções.js`](./00011-fun%C3%A7%C3%B5es.js) | Funções em JavaScript | Declaração de funções, `return`, parâmetros vs. argumentos, valores padrão, *hoisting* e escopo de funções aninhadas |
| **12** | [`00012-documentacao.js`](./00012-documentacao.js) | Documentação com JSDoc | Comentários de documentação (`/** */`), tags `@param` e `@returns` para descrever parâmetros e retornos |
| **13** | [`00013-funcaoAnonima.js`](./00013-funcaoAnonima.js) | Funções Anônimas | Funções sem nome atribuídas a variáveis/constantes e passagem de parâmetros |
| **14** | [`00014-arrowFunction.js`](./00014-arrowFunction.js) | Arrow Functions | Sintaxe curta (`=>`), diferença de escopo do `this` e simplificação para parâmetro único e retorno em uma linha |
| **15** | [`00015-callBackFunction.js`](./00015-callBackFunction.js) | Callback Functions | Passagem de funções como argumento para execução após tarefas, usando função nomeada, anônima e *arrow function* |

---

## 🎯 Boas Práticas Registradas

- **Prefira `const` e `let` em vez de `var`:** evita vazamento de escopo e comportamentos inesperados de *hoisting*.
- **Prefira comparação estrita (`===` e `!==`):** impede bugs causados por coerção implícita de tipos.
- **Mantenha condicionais limpas:** quando houver muitos `else if`, avalie refatorar com **Early Return**, **funções auxiliares** ou **objetos de mapeamento (Lookup Tables)**.
- **Trate exceções com `try / catch`:** evita que falhas inesperadas interrompam toda a aplicação sem feedback adequado.

---

## 🚀 Como Executar

Certifique-se de ter o [Node.js](https://nodejs.org/) instalado e execute qualquer arquivo pelo terminal a partir da raiz do repositório ou da pasta `js/`:

```bash
node js/001.js
```

---

[← Voltar para o README geral de Estudos](../README.md)

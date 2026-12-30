# ⚡ JavaScript — Estudos por Módulos

Repositório de estudos práticos de **JavaScript**, organizado em **módulos progressivos** conforme a evolução na linguagem.

---

## 📦 Módulo 01 — Fundamentos da Linguagem ([`modulo-01/`](./modulo-01))

Base da linguagem: variáveis, tipagem dinâmica, conversões, operadores, estruturas de controle, funções, boas práticas de Clean Code e tratamento de erros.

| # | Arquivo | Tema Principal | Conceitos Abordados |
| :-: | :--- | :--- | :--- |
| **01** | [`001.js`](./modulo-01/001.js) | Variáveis e Escopo | `var`, `let` e `const`, escopo de bloco, *hoisting*, *case sensitivity* e convenção `camelCase` |
| **02** | [`002-tipos-dados.js`](./modulo-01/002-tipos-dados.js) | Tipos de Dados | Tipagem dinâmica, tipos primitivos (`string`, `number`, `boolean`, `null`, `undefined`), `typeof`, aspas e nota técnica comparando tipagem no JS vs. PostgreSQL/Sequelize/NestJS |
| **03** | [`003-tamplate-literals.js`](./modulo-01/003-tamplate-literals.js) | Template Literals | Concatenação com `+` vs. interpolação de strings com crases (`` `${variavel}` ``) e múltiplos parâmetros no `console.log` |
| **04** | [`004-conversao-coercao.js`](./modulo-01/004-conversao-coercao.js) | Conversão e Coerção | Conversão explícita (`Number()`, `String()`, `.toString()`, `Boolean()`) vs. coerção implícita de tipos pelo motor JS |
| **05** | [`005-igual-diferente.js`](./modulo-01/005-igual-diferente.js) | Operadores de Comparação | Igualdade/desigualdade abstrata (`==`, `!=`) vs. igualdade/desigualdade estrita (`===`, `!==`) |
| **06** | [`006-operadores-logicos.js`](./modulo-01/006-operadores-logicos.js) | Operadores Lógicos | Operadores `&&` (AND), `||` (OR), `!` (NOT) e combinação de expressões booleanas |
| **07** | [`007-ternario.js`](./modulo-01/007-ternario.js) | Operador Ternário | Condicional inline em 3 etapas (`condicao ? verdadeiro : falso`) |
| **08** | [`008-falsy-truthy.js`](./modulo-01/008-falsy-truthy.js) | Falsy e Truthy | Valores avaliados como falsos (`false`, `0`, `-0`, `""`, `null`, `undefined`, `NaN`) e verdadeiros (`true`, `1`, strings não vazias, `{}`, `[]`) |
| **09** | [`009-if-else.js`](./modulo-01/009-if-else.js) | Condicionais e Clean Code | `if`, `else`, `else if`, `switch / case`, cuidado com `if` sem chaves e boas práticas de refatoração (*Early Return*, funções auxiliares e *Lookup Tables*) |
| **10** | [`00010-try.js`](./modulo-01/00010-try.js) | Tratamento de Erros | Captura e tratamento controlado de exceções em tempo de execução com `try / catch` |
| **11** | [`00011-funções.js`](./modulo-01/00011-fun%C3%A7%C3%B5es.js) | Funções em JavaScript | Declaração de funções, `return`, parâmetros vs. argumentos, valores padrão, *hoisting* e escopo de funções aninhadas |
| **12** | [`00012-documentacao.js`](./modulo-01/00012-documentacao.js) | Documentação com JSDoc | Comentários de documentação (`/** */`), tags `@param` e `@returns` para descrever parâmetros e retornos |
| **13** | [`00013-funcaoAnonima.js`](./modulo-01/00013-funcaoAnonima.js) | Funções Anônimas | Funções sem nome atribuídas a variáveis/constantes e passagem de parâmetros |
| **14** | [`00014-arrowFunction.js`](./modulo-01/00014-arrowFunction.js) | Arrow Functions | Sintaxe curta (`=>`), diferença de escopo do `this` e simplificação para parâmetro único e retorno em uma linha |
| **15** | [`00015-callBackFunction.js`](./modulo-01/00015-callBackFunction.js) | Callback Functions | Passagem de funções como argumento para execução após tarefas, usando função nomeada, anônima e *arrow function* |

---

## 📦 Módulo 02 — Objetos, Operadores Modernos, arrays, loops, e Datas ([`modulo-02/`](./modulo-02))

Manipulação de objetos, propriedades aninhadas, métodos, acesso seguro e operadores modernos de JavaScript.

| # | Arquivo | Tema Principal | Conceitos Abordados |
| :-: | :--- | :--- | :--- |
| **01** | [`001-objetos.js`](./modulo-02/001-objetos.js) | Objetos e Propriedades | Diferença entre entidade (banco) e objeto (JS), criação de objetos, propriedades aninhadas, métodos, notação de ponto e colchetes, e convenções (`camelCase`, `snake_case`, `kebab-case`) |
| **02** | [`002-acessandoObjeto.js`](./modulo-02/002-acessandoObjeto.js) | Acesso com `this` | Como acessar propriedades do próprio objeto dentro de um método usando o nome do objeto ou `this` (e por que `this` não funciona em *arrow functions*) |
| **03** | [`003-atualizandoobj.js`](./modulo-02/003-atualizandoobj.js) | Atualizando Objetos | Alteração de valores de propriedades existentes via notação de ponto e notação de colchetes |
| **04** | [`004-optionalChaining.js`](./modulo-02/004-optionalChaining.js) | Optional Chaining (`?.`) | Acesso seguro a propriedades aninhadas e métodos opcionais sem quebrar o código quando algum nível for `undefined` ou `null` |
| **05** | [`005-operadorCoalesNull.js`](./modulo-02/005-operadorCoalesNull.js) | Nullish Coalescing (`??`) | Definição de valor padrão apenas quando o lado esquerdo for `null` ou `undefined` (não ativa para `NaN`, `false`, `0` ou `""`) |
| **06** | [`006-strings.js`](./modulo-02/006-strings.js) | Métodos de String | `toUpperCase()`, `toLocaleLowerCase()`, `length`, `replace()`, `slice()`, `trim()`, `padStart()`, `padEnd()`, `split()` e `join()` (com boas práticas para e-mail, senha e mascaramento) |
| **07** | [`007-arrays.js`](./modulo-02/007-arrays.js) | Arrays (Listas) | Criação com `[]` e `new Array()`, acesso por índice e último item dinâmico (`length - 1`), `push()`, `unshift()`, `shift()`, `pop()` e verificação com `includes()` |
| **08** | [`008-for.js`](./modulo-02/008-for.js) | Laços de Repetição (`for`) | `for` tradicional, `for...in` (chaves/índices em objetos e arrays), `for...of` (valores em iteráveis) e iteração de objetos com `Object.values()` |
| **09** | [`009-break.js`](./modulo-02/009-break.js) | Controle de Fluxo (`break`) | Interrupção imediata de loops (`for`) e casos de `switch / case` usando `break` |
| **10** | [`00010-continue.js`](./modulo-02/00010-continue.js) | Controle de Fluxo (`continue`) | Pular a iteração atual de um loop e seguir diretamente para a próxima repetição |
| **11** | [`00011-data-hora.js`](./modulo-02/00011-data-hora.js) | Data e Hora (`Date`) | `new Date()`, timestamp (`getTime()`), diferença entre UTC no Node.js e horário local no navegador, `get*` / `set*`, formatação manual com `padStart()` e `toLocaleDateString()` / `toLocaleTimeString()` |
| **12** | [`00012-tolocalestring.js`](./modulo-02/00012-tolocalestring.js) | Formatação com `toLocaleString()` | Formatação localizada de datas (`pt-BR`, `en-US`, `dateStyle`, `day`/`month`/`year`) e valores monetários (`style: "currency"`, `currency: "BRL"`) |

---

## 📦 Módulo 03 — JavaScript Moderno, Imutabilidade e Assincronismo ([`modulo-03/`](./modulo-03))

Recursos modernos do ES6+, métodos funcionais de array, imutabilidade, módulos ES, Promises, `async/await` e consumo de API com `fetch` e `json-server`.

| # | Arquivo / Pasta | Tema Principal | Conceitos Abordados |
| :-: | :--- | :--- | :--- |
| **01** | [`01-strict-mode.js`](./modulo-03/01-strict-mode.js) | Strict Mode | Uso de `"use strict"` para evitar variáveis globais acidentais e erros silenciosos |
| **02** | [`02-desestruturacao.js`](./modulo-03/02-desestruturacao.js) | Desestruturação | Extração de valores de arrays e propriedades de objetos |
| **03** | [`03-rest-params.js`](./modulo-03/03-rest-params.js) | Rest Parameters (`...`) | Agrupamento de múltiplos argumentos em um array dentro de funções |
| **04** | [`04-spread.js`](./modulo-03/04-spread.js) | Spread Operator (`...`) | Espalhamento de arrays e objetos para cópia e composição |
| **05** | [`05-metodoMap.js`](./modulo-03/05-metodoMap.js) | Método `.map()` | Transformação de cada item de um array retornando um novo array |
| **06** | [`06-metodoFilter.js`](./modulo-03/06-metodoFilter.js) | Método `.filter()` | Filtragem de elementos com base em uma condição booleana |
| **07** | [`07-metodoFind.js`](./modulo-03/07-metodoFind.js) | Método `.find()` | Busca do primeiro elemento que atende a uma condição |
| **08** | [`08-metodos-every-some.js`](./modulo-03/08-metodos-every-some.js) | `.every()` e `.some()` | Verificação se todos ou pelo menos um elemento atendem a uma condição |
| **09** | [`09-metodoReduce.js`](./modulo-03/09-metodoReduce.js) | Método `.reduce()` | Redução de um array a um único valor acumulado (ex: somas, agrupamentos) |
| **10** | [`0010-imutabilidade.js`](./modulo-03/0010-imutabilidade.js) | Imutabilidade | Diferença entre referência e cópia com `{ ...obj }`, objetos aninhados (`book`/`updateBook`) e conexão com React |
| **11** | [`0011-modulos-import.js`](./modulo-03/0011-modulos-import.js) | Módulos ES (`import`) | Importação `default`, *named imports* e `import * as` |
| **12** | [`0012-modulos-export.js`](./modulo-03/0012-modulos-export.js) | Módulos ES (`export`) | Exportação `export default` e *named exports* |
| **13** | [`0013-promise.js`](./modulo-03/0013-promise.js) | Promises | Criação e consumo de promessas assíncronas (`resolve`, `reject`, `.then()`, `.catch()`, `.finally()`) |
| **14** | [`0014-async-await.js`](./modulo-03/0014-async-await.js) | `async` / `await` | Sintaxe assíncrona moderna com `try / catch` |
| **15** | [`0015-api/`](./modulo-03/0015-api) | Consumo de API (`fetch`) | Requisições HTTP com `fetch` + `async/await` consumindo `json-server` (`server.json`, `index.html`, `main.js`) |

---

## 🎯 Boas Práticas Registradas

- **Prefira `const` e `let` em vez de `var`:** evita vazamento de escopo e comportamentos inesperados de *hoisting*.
- **Prefira comparação estrita (`===` e `!==`):** impede bugs causados por coerção implícita de tipos.
- **Mantenha condicionais limpas:** quando houver muitos `else if`, avalie refatorar com **Early Return**, **funções auxiliares** ou **objetos de mapeamento (Lookup Tables)**.
- **Trate exceções com `try / catch`:** evita que falhas inesperadas interrompam toda a aplicação sem feedback adequado.

---

## 🚀 Como Executar

Certifique-se de ter o [Node.js](https://nodejs.org/) instalado e execute qualquer arquivo pelo terminal a partir da raiz do repositório:

```bash
node js/modulo-01/001.js
```

---

[← Voltar para o README geral de Estudos](../README.md)

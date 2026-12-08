# 🎨 CSS3 — Fundamentos de Estilização

Repositório de estudos práticos focados nos pilares do **CSS3**, explorando a anatomia das regras de estilo, o cálculo de especificidade na cascata e os combinadores de seletores.

---

## 📋 Índice de Aulas

| # | Pasta | Arquivos | Tema Principal | Conceitos Abordados |
| :-: | :--- | :--- | :--- | :--- |
| **01** | [`aula1/`](./aula1) | [`index.html`](./aula1/index.html) · [`anatomia.css`](./aula1/anatomia.css) | Anatomia do CSS | Estrutura de uma regra (`Selector`, `Declaration`, `Property`, `Property Value`, `{}`), tipos de seletores (universal `*`, elemento, `.classe`, `#id`, `[atributo]`, pseudo-classes e pseudo-elementos) |
| **02** | [`aula2/`](./aula2) | [`index.html`](./aula2/index.html) · [`especificidade.css`](./aula2/especificidade.css) | Especificidade e Cascata | Pesos de seletores, desempate pela ordem de declaração, prioridade de estilo inline e `!important`, e boas práticas de manutenção |
| **03** | [`aula3/`](./aula3) | [`index.html`](./aula3/index.html) · [`combinators.css`](./aula3/combinators.css) | Combinadores e Herança | Descendente (` `), filho direto (`>`), irmão adjacente (`+`), irmão geral (`~`), lista de seletores (`,`) e diferença de herança (*inheritance*) entre `color` e `margin` |

---

## 🧠 Referência Rápida

### Pesos de Especificidade
| Seletor / Origem | Peso / Prioridade | Exemplo |
| :--- | :---: | :--- |
| Universal (`*`) | `0` | `* { color: black; }` |
| Elemento | `1` | `h1 { color: blue; }` |
| Classe / Atributo / Pseudo-classe | `10` | `.green { color: green; }` |
| ID | `100` | `#text { color: red; }` |
| Estilo Inline (`style=""`) | Sobrepõe seletores | `<h1 style="color: purple;">` |
| `!important` | Sobrepõe tudo | Evitar usar em produção |

### Combinadores de Seletores
| Combinador | Símbolo | Comportamento |
| :--- | :---: | :--- |
| Descendente | `A B` | Seleciona qualquer `B` dentro de `A` (em qualquer nível) |
| Filho Direto | `A > B` | Seleciona apenas `B` que seja filho direto de `A` |
| Irmão Adjacente | `A + B` | Seleciona o primeiro `B` imediatamente após `A` |
| Irmão Geral | `A ~ B` | Seleciona todos os `B` que vêm após `A` no mesmo pai |
| Agrupamento | `A, B` | Aplica a mesma regra para múltiplos seletores |

> **Boa prática registrada nas aulas:** evite estilos *inline* e `!important` para manter o CSS previsível e fácil de depurar, e consulte sempre a documentação oficial na **MDN Web Docs**.

---

## 🚀 Como Visualizar

Abra o arquivo `index.html` de qualquer pasta (`aula1/`, `aula2/` ou `aula3/`) no navegador ou execute com a extensão **Live Server** no VS Code.

---

[← Voltar para o README geral de Estudos](../README.md)

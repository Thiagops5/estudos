# 💱 Convert — Conversor de Moedas

Projeto prático de conversão de moedas (**Dólar Americano**, **Euro** e **Libra Esterlina** para **Real Brasileiro**), desenvolvido como exercício de consolidação da base de **JavaScript** aplicada ao **DOM**.

> **Contexto do exercício:** a estrutura em HTML ([`index.html`](./index.html)) e a estilização em CSS ([`styles.css`](./styles.css)) já vieram prontas como base do desafio; toda a lógica de interação, validação, manipulação do DOM, formatação e tratamento de erros em [`scripts.js`](./scripts.js) foi implementada do zero.

---

## ⚙️ Funcionalidades

- **Filtro de entrada em tempo real:** impede a digitação de letras no campo de valor usando Expressão Regular (`/\D+/g`).
- **Conversão dinâmica por moeda:** suporta **USD** (`US$`), **EUR** (`€`) e **GBP** (`£`) usando `switch / case`.
- **Exibição da cotação e do resultado:** atualiza dinamicamente o rodapé com a cotação unitária e o valor convertido em Reais (`R$`).
- **Formatação monetária brasileira:** utiliza `toLocaleString("pt-BR", ...)` para formatar valores no padrão `R$ 0,00`.
- **Validação e tratamento de erros:** verifica valores inválidos com `isNaN()` e protege a execução com `try / catch`.

---

## 🧠 Anatomia do JavaScript ([`scripts.js`](./scripts.js))

### 1. Constantes de Cotação
| Variável | Valor | Descrição |
| :--- | :---: | :--- |
| `USD` | `4.87` | Cotação fixa do Dólar Americano |
| `EUR` | `5.32` | Cotação fixa do Euro |
| `GBP` | `6.08` | Cotação fixa da Libra Esterlina |

### 2. Elementos do DOM Capturados
| Variável | Seletor / Método | Papel na Interface |
| :--- | :--- | :--- |
| `form` | `document.querySelector("form")` | Formulário principal que dispara a conversão no `submit` |
| `amount` | `document.getElementById("amount")` | Campo de entrada (`<input>`) onde o usuário digita o valor |
| `currency` | `document.getElementById("currency")` | Caixa de seleção (`<select>`) com a moeda escolhida |
| `footer` | `document.querySelector("main footer")` | Área de resultado que recebe/remove a classe `.show-result` |
| `description` | `document.getElementById("description")` | Exibe a cotação unitária (ex: `US$ 1 = R$ 4,87`) |
| `result` | `document.getElementById("result")` | Exibe o valor final convertido em Reais |

### 3. Eventos e Fluxo de Execução
- **Evento `input` em `amount`:**
  - Usa `amount.addEventListener("input", ...)` para monitorar cada caractere digitado.
  - Aplica a regex `/\D+/g` com `.replace(hasCharactersRegex, "")` para remover qualquer caractere que não seja dígito numérico.
- **Evento `onsubmit` em `form`:**
  - Chama `event.preventDefault()` para evitar o recarregamento padrão da página.
  - Usa `switch (currency.value)` para identificar a moeda selecionada (`"USD"`, `"EUR"`, `"GBP"`) e chamar `convertCurrency(amount.value, cotacao, simbolo)`.

### 4. Funções Implementadas
- **`convertCurrency(amount, price, symbol)`**
  - Executa dentro de um bloco `try / catch` para capturar eventuais falhas sem quebrar a página.
  - Atualiza `description.textContent` com a cotação formatada via *Template Literal*.
  - Calcula `total = amount * price` e valida com `isNaN(total)` **antes** de formatar o número para texto.
  - Formata o total com `formatCurrencyBRL(total).replace("R$", "")` e exibe em `result.textContent`.
  - Adiciona a classe `show-result` no `footer` (`footer.classList.add("show-result")`) para revelar o resultado; em caso de erro no `catch`, remove a classe e exibe um `alert`.
- **`formatCurrencyBRL(value)`**
  - Converte o valor com `Number(value)` e aplica `.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })` para retornar o formato monetário brasileiro.

### 5. Diferença entre `onsubmit` e `addEventListener`

- **`form.onsubmit = ...`**: atribui apenas **uma** função ao evento. Se outra for definida depois no código, ela **sobrescreve** a anterior.
- **`elemento.addEventListener("evento", ...)`**: permite **adicionar várias** funções ao mesmo evento sem apagar as anteriores, sendo a forma mais recomendada em projetos maiores.

---

## 🚀 Como Executar

1. Abra o arquivo [`index.html`](./index.html) diretamente no navegador, ou
2. Utilize a extensão **Live Server** no VS Code para visualizar com recarregamento automático.

---

[← Voltar para o README geral de Estudos](../../README.md)

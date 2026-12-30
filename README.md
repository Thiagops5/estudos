# 📚 Estudos & Trabalhos Acadêmicos

Repositório central onde reúno **todos os meus estudos independentes, exercícios práticos e trabalhos da faculdade** (UNIPAR — Análise e Desenvolvimento de Sistemas), organizados por tecnologia e em ordem cronológica, com documentação detalhada em cada módulo.

---

## 🎓 Faculdade — Aulas e Trabalhos

Cada ano possui um índice próprio com todas as aulas em ordem cronológica e um `README.md` individual explicando os conceitos trabalhados e o que foi aprendido:

| Ano | Índice | Principais Tecnologias | Conteúdo |
| :---: | :--- | :--- | :---: |
| **2025** | [📂 `faculdade/2025`](./faculdade/2025/README.md) | HTML5, CSS3, JavaScript (Fetch API) e Linguagem C (Lógica, Loops e Vetores) | 8 aulas |
| **2026** | [📂 `faculdade/2026`](./faculdade/2026/README.md) | Node.js, Express, TypeScript, Prisma, Sequelize, MongoDB, Redis, Docker, React 19, Next.js 16, Tailwind v4, JWT e MCP | 23 aulas |

---

## 🧪 Laboratório de Fundamentos (Estudos Independentes)

Práticas e revisões fora da sala de aula para consolidar a base de desenvolvimento web, lógica de programação e ferramentas de produtividade:

| Módulo | Índice | Conteúdo | Aulas / Materiais |
| :--- | :--- | :--- | :---: |
| 🌐 **HTML5** | [📂 `HTML/`](./HTML/README.md) | Listas, exibição de códigos, links/âncoras, imagens, SEO e estruturação semântica (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`) | 6 aulas |
| 🎨 **CSS3** | [📂 `Css/`](./Css/README.md) | Anatomia do CSS, seletores, cálculo de especificidade, cascata, combinadores (` `, `>`, `+`, `~`) e herança | 3 aulas |
| ⚡ **JavaScript** | [📂 `js/`](./js/README.md) | Fundamentos, funções, objetos, strings, arrays, loops, `Date`, ES6+ (`map`/`filter`/`reduce`), imutabilidade, módulos, Promises, `async/await` e `fetch` | 42 aulas (3 módulos) |
| 🧭 **Caminhos Web** | [`aula-caminhos/`](./aula-caminhos) | Navegação e caminhos relativos/absolutos entre arquivos HTML | Prática |
| 🛠️ **Mini Projetos** | [`Projetos/`](./Projetos) | [💱 Conversor de Moedas (`01projeto-convert`)](./Projetos/01projeto-convert/README.md) · [💸 Refund (`02-projeto-refound`)](./Projetos/02-projeto-refound/README.md) · revisão HTML | 3 projetos |
| 📊 **Excel** | [`exel/`](./exel) | Materiais e planilhas do curso de Excel Intermediário (SENAR) | 3 kits |

---

## 🚀 Projetos Maiores no GitHub

Trabalhos mais robustos que possuem repositório próprio:

- 🌱 **[Agro Nezer](https://github.com/Thiagops5/agro-nezer)** — Plataforma full-stack de gestão agrícola (Express, PostgreSQL/Sequelize, S3 e Next.js 16)
- 🔐 **[Biblioteca JWT — API](https://github.com/Thiagops5/jwt-api)** & **[App](https://github.com/Thiagops5/jwt-app)** — Sistema completo de biblioteca com autenticação JWT e Next.js 16
- 📊 **[Análise de Dados com Python](https://github.com/Thiagops5/aulas-analise-de-dados-com-py)** — Notebooks de análise de dados em Python

---

## 📁 Estrutura do Repositório

```text
estudos/
├── faculdade/
│   ├── 2025/              # 8 aulas de HTML, CSS, JS (API) e Linguagem C
│   └── 2026/              # 23 aulas de Node, Express, Prisma, Redis, MongoDB, React, Next.js e MCP
├── HTML/                  # 6 aulas de fundamentos e semântica HTML5 (+ README.md)
├── Css/                   # 3 aulas de anatomia, especificidade e combinadores CSS3 (+ README.md)
├── js/
│   ├── modulo-01/         # 15 aulas de fundamentos de JavaScript, funções e Clean Code
│   ├── modulo-02/         # 12 aulas de objetos, strings, arrays, loops (for/break/continue), Date e toLocaleString()
│   └── modulo-03/         # 15 aulas de ES6+ (map/filter/reduce), imutabilidade, módulos, Promises, async/await e fetch (+ README.md)
├── aula-caminhos/         # Prática de caminhos relativos e links
├── Projetos/              # Mini projetos práticos (Conversor de Moedas, Refund e revisão HTML)
├── exel/                  # Excel Intermediário (SENAR)
├── .gitignore
└── README.md
```

---

## ⚙️ Observações Técnicas

- Projetos Node/React/Next não versionam `node_modules/` — basta rodar `npm install` dentro da pasta da aula desejada.
- Projetos que utilizam variáveis de ambiente possuem um arquivo `.envex` (copie para `.env` antes de executar).
- Os scripts da pasta `js/` podem ser executados diretamente com `node js/modulo-01/<arquivo>.js`.

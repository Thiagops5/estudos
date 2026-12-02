# 📚 Estudos & Trabalhos Acadêmicos

Repositório central onde reúno **todos os meus estudos independentes, exercícios práticos e trabalhos virtuais da faculdade** (UNIPAR — Análise e Desenvolvimento de Sistemas), todos organizados cronologicamente e amplamente documentados.

---

## 🎓 Faculdade — Aulas e Trabalhos

Cada ano possui um índice próprio com todas as aulas em ordem cronológica e um `README.md` individual explicando os conceitos trabalhados e o que foi aprendido:

| Ano | Índice | Principais Tecnologias | Projetos |
| :---: | :--- | :--- | :---: |
| **2025** | [📂 `faculdade/2025`](./faculdade/2025/README.md) | HTML5, CSS3, JavaScript (Fetch API) e Linguagem C (Lógica, Loops e Vetores) | 8 aulas |
| **2026** | [📂 `faculdade/2026`](./faculdade/2026/README.md) | Node.js, Express, TypeScript, Prisma, Sequelize, MongoDB, Redis, Docker, React 19, Next.js 16, Tailwind v4, JWT e MCP | 23 aulas |

---

## 🧪 Laboratório de Fundamentos (Estudos Independentes)

Práticas e revisões fora da sala de aula para consolidar a base de desenvolvimento web e ferramentas de produtividade:

| Pasta | Conteúdo |
| :--- | :--- |
| [`HTML/`](./HTML) | Estrutura semântica, listas, blocos de código e fundamentos HTML5 |
| [`Css/`](./Css) | Anatomia do CSS, especificidade e combinadores |
| [`js/`](./js) | Exercícios de fundamentos de JavaScript |
| [`aula-caminhos/`](./aula-caminhos) | Navegação e caminhos relativos/absolutos entre arquivos |
| [`Projetos/`](./Projetos) | Mini projetos práticos de revisão |
| [`exel/`](./exel) | Materiais e planilhas do curso de Excel Intermediário (SENAR) |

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
│   ├── 2025/          # 8 aulas de HTML, CSS, JS (API) e Linguagem C
│   └── 2026/          # 23 aulas de Node, Express, Prisma, Redis, MongoDB, React, Next.js e MCP
├── HTML/              # Revisão de fundamentos HTML
├── Css/               # Revisão de fundamentos CSS
├── js/                # Práticas de JavaScript
├── aula-caminhos/     # Prática de caminhos e links
├── Projetos/          # Mini projetos de estudo
├── exel/              # Excel Intermediário (SENAR)
├── .gitignore
└── README.md
```

---

## ⚙️ Observações Técnicas

- Projetos Node/React/Next não versionam `node_modules/` — basta rodar `npm install` dentro da pasta da aula desejada.
- Projetos que utilizam variáveis de ambiente possuem um arquivo `.envex` (copie para `.env` antes de executar).

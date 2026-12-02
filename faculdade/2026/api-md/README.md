# `api-md`

- **Data da aula:** 31/08/2026
- **Tema:** Middlewares Avançados, Enriquecimento de `req` e Rotas Protegidas em Router Modular

## Sobre a aula
Aprofundamento em middlewares no Express, combinando um middleware global que anexa o timestamp (`req.requestTime`) para medir tempo de processamento e um router modular (`/admin`) protegido por middleware de verificação de header `authorization`.

## Conceitos trabalhados
- **Enriquecimento do objeto `req`:** `time.middleware.js` adiciona `req.requestTime = Date.now()` para ser consumido nas rotas.
- **Medição de latência/tempo de resposta:** cálculo `Date.now() - req.requestTime` após um `setTimeout` simulando processamento.
- **Proteção de grupo de rotas com `router.use()`:** `adminMiddleware` aplicado a todas as rotas de `admin.router.js` (`GET`, `PUT`, `DELETE`).
- Leitura de cabeçalhos HTTP (`req.headers['authorization']`) e retorno `403 Forbidden` quando ausente.

## O que foi aprendido
- Como compartilhar dados calculados em um middleware com os handlers das rotas através do objeto `req`.
- Como proteger um módulo inteiro de rotas administrativas usando `router.use(adminMiddleware)` sem repetir o middleware em cada endpoint.
- Organização de módulo por domínio (`admin.router.js`, `admin.controller.js`, `admin.middleware.js`).

## Tecnologias
- Node.js & Express 5
- Nodemon

## Como executar
```bash
npm install
npm start
```

---
[← Voltar para o índice de aulas](../README.md)

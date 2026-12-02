//1. aqui eu tenho que criar o servidor e colocar para rodar na porta 3000, puxar as rotas e rodar, só isso

const express = require('express');
const app = express();
const port = 3000;
app.use(express.json());
const rotasDaPessoa = require('./routes/pessoa.routes');
const errorMiddleware = require('./middlewares/error.middleware');

app.use('/pessoas', rotasDaPessoa);
app.use(errorMiddleware);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
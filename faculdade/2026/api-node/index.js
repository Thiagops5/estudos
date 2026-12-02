const express = require("express");
const app = express();
const port = 3000;


app.use(express.json()); // middleware para receber json

// função callback
app.get("/ola", (req, res) => {
    console.log(JSON.stringify(req.query));
    const busca = req.query.busca;
    if (busca) {
        return res.status(200).send({ "message": `Você buscou por: ${busca}` });
    }
  res.status(400).send({ mensagem: "Erro ao buscar" });
});

app.post("/ola", (req, res) => {
    if (!req.body?.nome) {
    return res.status(400).send({ message: "O campo 'nome' é obrigatório." });
  }
  const { nome } = req.body;
  res.status(200).send({ message: `Olá, ${nome}!` });
});



app.listen(port, () => {
  console.log(`Tá funcionando aqui http://localhost:${port}`);
});
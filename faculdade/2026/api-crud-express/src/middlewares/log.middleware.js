// aqui basicamente ele vai pegar os dados da requisição que quando eu escrever qualquer dado ou requisição que seja ele vai mostrar no terminal do npm start, e dentro desse console.log ele vai mostrar o que eu escrever dentro dele, como o metodo, a data, a hora e uma infinidade de outras coisas que eu posso colocar nele. e dai no routes eu coloquei ele dentro de app.use para sempre ele ser achamado quando fazer a requisição e não atribui ele em uma rota especifica


const logMiddleware = (req, res, next) => {
  console.log({
     metodo: req.method,
    url: req.originalUrl,
    data: new Date().toLocaleString("pt-BR", {
        timeZone: "America/Sao_Paulo"})
  });
  next();
};



module.exports = logMiddleware;
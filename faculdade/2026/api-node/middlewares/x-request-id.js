const {v4} = require('uuid');

const xRequestId = (req, res, next) => {
  const requestId = v4();
  res.setHeader('x-request-id', requestId);
  req.requestId = requestId;
  next();
};

module.exports = xRequestId;




//tipos de middlewares: geral(app.use), de rota(app.get, app.post),de  de erro(app.use com 4 parâmetros), de terceiros(express.json, express.urlencoded, cors, helmet, etc)
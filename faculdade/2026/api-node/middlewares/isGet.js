const isGet = (req, res, next) => {
  if (req.method !== 'GET') {
    return res.status(405).send({ message: 'Método não permitido. Use GET.' });
  }
  next();
};

module.exports = isGet;

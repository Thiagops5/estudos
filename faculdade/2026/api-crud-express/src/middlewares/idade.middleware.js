// Middleware para validar a idade de uma pessoa usando if e else em que se a idade estiver entre 0 e 120 anos ele vai deixar passar que seria o next do if, se não ele vai cair naquela caixa de erro e não deixara avançar



const idadeMiddleware = (req, res, next) => {
  try {
    const { idade } = req.body;
    if (idade >= 0 && idade <= 120) {
      next();
    } else {
      res.status(400).json({ erro: 'A idade deve estar entre 0 e 120 anos.' });
    }
  } catch (error) {
    res.status(500).json({ erro: 'Erro interno do servidor.' });
  }
};

module.exports = idadeMiddleware;
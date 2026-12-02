const errorMiddleware = (err, req, res, next) => {
    console.error(` [ERRO GLOBAL] ${err.message}`);


    res.status(500).json({ erro: 'Ocorreu um erro interno no servidor.' });
};

module.exports = errorMiddleware;
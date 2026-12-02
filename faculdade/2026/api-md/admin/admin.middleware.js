const adminMiddleware = (req, res, next) => {
  console.log(req.headers);
  const token = req.headers['authorization'];
  if (token) {
    next();
  } else {
    res.status(403).send('Forbidden');
  }
};

module.exports = adminMiddleware;
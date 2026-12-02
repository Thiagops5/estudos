const addTimestamp = (req, res, next) => {
  req.requestTime = Date.now();
  next();
};

module.exports = addTimestamp;
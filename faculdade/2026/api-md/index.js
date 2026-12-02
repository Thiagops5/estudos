const express = require('express');
const addTimestamp = require('./middlewares/time.middleware');
const adminRouter = require('./admin/admin.router');
const app = express();
const port = 3000;

app.use(addTimestamp);
app.use('/admin', adminRouter);

app.get('/', (req, res) => {
  setTimeout(() => {
    const processingTime = Date.now() - req.requestTime;
  res.send(`Requisição recebida em ${req.requestTime}. 
    Tempo de processamento: ${processingTime}ms.`);
  }, 200);
});

app.listen(port, () => {
  console.log(`Rodando Aqui http://localhost:${port}`);
});
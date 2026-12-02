//3. o ultimo lugar que se mexe, é o lugar que ficam as rotas da aplicação, do que vai usar depois do / para chamar a rota, e qual função vai ser chamada para tratar a requisição
// lembra que primeiro eu coloco o middleware pra depois o serviço


const { Router } = require('express');
const router = Router();
const { buscaPessoas, atualizaPessoa, deletaPessoa, criacaoPessoa, buscaPessoaPorId  } = require('../controllers/pessoa.controller');
const logMiddleware = require('../middlewares/log.middleware');
const idadeMiddleware = require('../middlewares/idade.middleware');

router.use(logMiddleware);


router.get('/', buscaPessoas);
router.get('/:id', buscaPessoaPorId);
router.post('/', idadeMiddleware, criacaoPessoa);
router.put('/:id', idadeMiddleware, atualizaPessoa);
router.delete('/:id', deletaPessoa);


module.exports = router;
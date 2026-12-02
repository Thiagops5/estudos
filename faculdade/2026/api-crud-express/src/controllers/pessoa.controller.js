// 2.  lugar que fala o que o serviço vai fazer,
// 1.eu escrevo o seviço, 
// 2. eu escrevo o que o serviço vai fazer no controller,
// 3. eu escrevo no routes o nome da constante que eu escrevi no controller e a consição para ele ser usado como /pessoa, /pessoa/:id, /pessoa/ e etc, e qual função vai ser chamada para tratar a requisição
const { findAll, findById, create, attPorId, apagaPeloId } = require('../services/pessoa.service');



const buscaPessoas = async (req, res) => {
    try {
        // aqui ele vai listar todas as pessoas que eu escrevi 
        const pessoas = await findAll();
        res.json(pessoas);
    } catch (error) {
        res.status(500).json({error: error.message});
    }
}

const buscaPessoaPorId = async (req, res) => {

// aqui ele vai buscar a pessoa pelo id que eu escrevi no service
    const id = req?.params?.id;
    if (!id) {
        res.status(400).json({ erro: 'ID da pessoa não fornecido' } );
        return;
    }
    try {
        const pessoa = await findById(id);
        if (!pessoa) {
            res.status(404).json({ erro: 'Pessoa não encontrada' });
            return;
        }
        res.json(pessoa);
    } catch (error) {
        res.status(500).json({error: error.message});
    }
}

const criacaoPessoa = async (req, res) => {
    try {
        const pessoa = req.body;
        const novaPessoa = await create(pessoa);
        res.status(201).json(novaPessoa);
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
}

const atualizaPessoa = async (req, res) => {
    const id = req?.params?.id;
    // para atualizar a pessoa eu vou pegar o id, atualizar ela e pegar a resposta(res) que nomeei de pessoa lá no service, e trazer para o controller uqe vai me voltar a pessoa atulizada ou um erro na tela, e se o id não existir ele vai me dar um erro 404 que é um dos requisitos do trabalho
    if (!id) {
        res.status(400).json({ erro: 'ID da pessoa não fornecido' });
        return;
    }
    try {
        const pessoa = req.body; 
        const pessoaAtualizada = await attPorId(id, pessoa); 
        
        res.json(pessoaAtualizada); 
    } catch (error) {
        // um dos requisitos que é colocar o erro 404 se o ID não existir
        if (error.response && error.response.status === 404) {
            res.status(404).json({ erro: "Pessoa não encontrada" });
        } else {
            res.status(500).json({ erro: error.message });
        }
    }
  }

const deletaPessoa = async (req, res) => {
// para deletar a pessoa pelo id que eu escrevi no service, deleta ela e se der certo me retorna a mensagem de sucesso, se não der certo me retorna o erro 500
    const id = req?.params?.id;
    if (!id) {
        res.status(400).json({ erro: 'ID da pessoa não fornecido' });
        return;
    }
    try {
        const pessoa = await apagaPeloId(id);
        res.status(204).send();
    } catch (error) {
        if (error.response && error.response.status === 404) {
            res.status(404).json({ erro: 'Pessoa não encontrada' });
        } else {
            res.status(500).json({ erro: error.message });
        }
    }
}


module.exports = {
    buscaPessoas: buscaPessoas,
    criacaoPessoa: criacaoPessoa,
    buscaPessoaPorId: buscaPessoaPorId,
    atualizaPessoa: atualizaPessoa,
    deletaPessoa: deletaPessoa
}
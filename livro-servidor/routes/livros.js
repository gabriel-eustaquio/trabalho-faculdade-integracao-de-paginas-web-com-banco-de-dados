const express = require('express');
const { obterLivros, incluir, excluir } = require('../modelo/livro-dao');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const livros = await obterLivros();
    res.json(livros);
  } catch (erro) {
    console.log(erro);
    res.status(500).json({ erro: 'Erro ao obter livros.' });
  }
});

router.post('/', async (req, res) => {
  try {
    const livro = req.body;
    console.log(livro);
    await incluir(livro);
    res.status(201).json({ mensagem: 'Livro incluído com sucesso.' });
  } catch (erro) {
    console.log(erro);
    res.status(500).json({ erro: 'Erro ao incluir o livro.' });
  }
});

router.delete('/:codigo', async (req, res) => {
  try {
    const codigo = req.params.codigo;
    await excluir(codigo);
    res.json({ mensagem: 'Livro excluído com sucesso.' });
  } catch (erro) {
    console.log(erro);
    res.status(500).json({ erro: 'Erro ao excluir o livro.' });
  }
});

module.exports = router;

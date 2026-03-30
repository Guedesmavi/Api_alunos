// Importar as funções do Model
const alunosModel = require('../Models/alunoModel');

// ============================================================
// FUNÇÃO: listarTodos (ASSÍNCRONA)
// ROTA: GET /aluno
// DESCRIÇÃO: Lista todos os aluno do banco de dados
// ============================================================
async function listarTodos(req, res) {
  try {
    const aluno = await alunosModel.listarTodos();
    res.status(200).json(aluno);
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao listar aluno',
      erro: erro.message
    });
  }
}

// ============================================================
// FUNÇÃO: buscarPorrm (ASSÍNCRONA)
// ROTA: GET /aluno/:rm
// ============================================================
async function buscarPorRm(req, res) {
  try {
    const rm = parseInt(req.params.rm);
   
    if (isNaN(rm)) {
      return res.status(400).json({
        mensagem: 'rm inválido'
      });
    }
   
    const alunos = await alunosModel.buscarPorRm(rm);
   
    if (alunos) {
      res.status(200).json(alunos);
    } else {
      res.status(404).json({
        mensagem: `alunos ${rm} não encontrado`
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao buscar alunos',
      erro: erro.message
    });
  }
}

// ============================================================
// FUNÇÃO: criar (ASSÍNCRONA)
// ROTA: POST /aluno
// ============================================================
async function criar(req, res) {
  try {
    const { nome, email, tel, turma } = req.body;
   
    // Valrmações
    if (!nome || !email || !tel || !turma) {
      return res.status(400).json({
        mensagem: 'Todos os campos são obrigatórios'
      });
    }
   
    const novoalunos = await alunosModel.criar({
      nome,
      email,
      tel,
      turma
    });
   
    res.status(201).json(novoalunos);
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao criar aluno',
      erro: erro.message
    });
  }
}

// ============================================================
// FUNÇÃO: atualizar (ASSÍNCRONA)
// ROTA: PUT /aluno/:rm
// ============================================================
async function atualizar(req, res) {
  try {
    const rm = parseInt(req.params.rm);
    const { nome, email, tel, turma } = req.body;
   
    if (isNaN(rm)) {
      return res.status(400).json({
        mensagem: 'rm inválido'
      });
    }
   
    if (!nome || !email || !tel || !turma) {
      return res.status(400).json({
        mensagem: 'Todos os campos são obrigatórios'
      });
    }
   
    const alunosAtualizado = await alunosModel.atualizar(rm, {
      nome,
      email,
      tel,
      turma
    });
   
    if (alunosAtualizado) {
      res.status(200).json(alunosAtualizado);
    } else {
      res.status(404).json({
        mensagem: `alunos ${rm} não encontrado`
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao atualizar alunos',
      erro: erro.message
    });
  }
}

// ============================================================
// FUNÇÃO: deletar (ASSÍNCRONA)
// ROTA: DELETE /aluno/:rm
// ============================================================
async function deletar(req, res) {
  try {
    const rm = parseInt(req.params.rm);
   
    if (isNaN(rm)) {
      return res.status(400).json({
        mensagem: 'rm inválido'
      });
    }
   
    const deletado = await alunosModel.deletar(rm);
   
    if (deletado) {
      res.status(200).json({
        mensagem: `alunos ${rm} removrmo com sucesso`
      });
    } else {
      res.status(404).json({
        mensagem: `alunos ${rm} não encontrado`
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao deletar alunos',
      erro: erro.message
    });
  }
}

// ============================================================
// EXPORTAR TODAS AS FUNÇÕES
// ============================================================
module.exports = {
  listarTodos,
  buscarPorRm,
  criar,
  atualizar,
  deletar,
};


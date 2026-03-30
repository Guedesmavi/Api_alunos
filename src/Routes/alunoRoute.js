// Importar o Express para criar o router
const express = require('express');
const router = express.Router();

// Importar as funções do Controller
const alunosController = require('../Controllers/alunoController');

// ============================================================
// DEFINIÇÃO DAS ROTAS
// ============================================================

// GET /alunos - Listar todos os alunos
router.get('/', alunosController.listarTodos);

// GET /alunos/:id - Buscar aluno específico por RM
router.get('/:rm', alunosController.buscarPorRm);

// POST /alunos - Criar novo aluno
router.post('/', alunosController.criar);

// PUT /alunos/:rm - Atualizar aluno completo
router.put('/:rm', alunosController.atualizar);

// DELETE /alunos/:rm - Deletar aluno
router.delete('/:rm', alunosController.deletar);

// ============================================================
// EXPORTAR O ROUTER
// ============================================================
module.exports = router;
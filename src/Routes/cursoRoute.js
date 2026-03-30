// Importar o Express para criar o router
const express = require('express');
const router = express.Router();

// Importar as funções do Controller
const cursoController = require('../Controllers/cursoController');

// ============================================================
// DEFINIÇÃO DAS ROTAS
// ============================================================

// GET /cursos - Listar todos os cursos
router.get('/', cursoController.listarTodos);

// GET /cursos/:id - Buscar curso específico por ID
router.get('/:id', cursoController.buscarPorId);

// POST /cursos - Criar novo curso
router.post('/', cursoController.criar);

// PUT /cursos/:id - Atualizar curso
router.put('/:id', cursoController.atualizar);

// DELETE /cursos/:id - Deletar curso
router.delete('/:id', cursoController.deletar);

// ============================================================
// EXPORTAR O ROUTER
// ============================================================
module.exports = router;
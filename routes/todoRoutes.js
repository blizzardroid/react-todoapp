const express = require('express');
const router = express.Router();
const todoController = require('../controllers/todoController');

// GET /api/todos?listId=1
router.get('/', todoController.getAllTodos);

// GET /api/todos/:id
router.get('/:id', todoController.getTodoById);

// POST /api/todos
router.post('/', todoController.createTodo);

// PATCH /api/todos/:id
router.patch('/:id', todoController.updateTodo);

// DELETE /api/todos/:id
router.delete('/:id', todoController.deleteTodo);

module.exports = router;


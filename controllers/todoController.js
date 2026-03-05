const Todo = require('../models/Todo');
const { successResponse, errorResponse } = require('../utils/responseHelper');

// GET todos per listId (query: ?listId=1)
exports.getAllTodos = async (req, res) => {
    try {
        const { listId } = req.query;
        if (!listId) {
            return errorResponse(res, 'listId obbligatorio', 400);
        }
        const todos = await Todo.findAllByListId(listId);
        return successResponse(res, todos, 'Todo recuperati con successo');
    } catch (err) {
        console.error(err);
        return errorResponse(res, 'Errore nel recupero dei todo', 500, { details: err.message });
    }
};

// GET todo per id
exports.getTodoById = async (req, res) => {
    try {
        const todoId = req.params.id;
        const todo = await Todo.findById(todoId);
        return successResponse(res, todo, 'Todo recuperato con successo');
    } catch (err) {
        console.error(err);
        return errorResponse(res, 'Errore nel recupero del todo', 500, { details: err.message });
    }
};

// POST crea nuovo todo
exports.createTodo = async (req, res) => {
    try {
        const { name, list_id, duedate, completed } = req.body;
        const newTodo = await Todo.create({ name, listId: list_id, duedate, completed });
        return successResponse(res, newTodo, 'Todo creato con successo', 201);
    } catch (err) {
        console.error(err);
        return errorResponse(res, 'Errore nella creazione del todo', 500, { details: err.message });
    }
};

// PATCH aggiorna todo
exports.updateTodo = async (req, res) => {
    try {
        const todoId = req.params.id;
        const userId = req.user.userId; // Preso dal token JWT
        const { name, duedate, completed } = req.body;

        // Verifica che il todo appartenga all'utente
        const todo = await Todo.verifyOwnership(todoId, userId);
        if (!todo) {
            return errorResponse(res, 'Non autorizzato a modificare questo todo', 403);
        }

        const updatedTodo = await Todo.update(todoId, { name, duedate, completed });
        return successResponse(res, updatedTodo, 'Todo aggiornato con successo');
    } catch (err) {
        console.error(err);
        return errorResponse(res, 'Errore nell\'aggiornamento del todo', 500, { details: err.message });
    }
};

// DELETE elimina todo
exports.deleteTodo = async (req, res) => {
    try {
        const todoId = req.params.id;
        const userId = req.user.userId; // Preso dal token JWT

        // Verifica che il todo appartenga all'utente
        const todo = await Todo.verifyOwnership(todoId, userId);
        if (!todo) {
            return errorResponse(res, 'Non autorizzato a eliminare questo todo', 403);
        }

        await Todo.remove(todoId);
        return successResponse(res, null, 'Todo eliminato con successo', 204);
    } catch (err) {
        console.error(err);
        return errorResponse(res, 'Errore nella cancellazione del todo', 500, { details: err.message });
    }
};


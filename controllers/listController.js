const List = require('../models/List');
const { successResponse, errorResponse } = require('../utils/responseHelper');

// GET tutte le liste per userId
exports.getAllLists = async (req, res) => {
    try {
        const userId = req.user.userId; // Preso dal token JWT
        const lists = await List.findAllByUserId(userId);
        return successResponse(res, lists, 'Liste recuperate con successo');
    } catch (err) {
        console.error(err);
        return errorResponse(res, 'Errore nel recupero delle liste', 500, { details: err.message });
    }
};

// GET lista per id
exports.getListById = async (req, res) => {
    try {
        const listId = req.params.id;
        const userId = req.user.userId; // Preso dal token JWT
        const list = await List.findById(listId);

        // Verifica che la lista appartenga all'utente autenticato
        if (list && list.user_id !== userId) {
            return errorResponse(res, 'Non autorizzato ad accedere a questa lista', 403);
        }

        return successResponse(res, list, 'Lista recuperata con successo');
    } catch (err) {
        console.error(err);
        return errorResponse(res, 'Errore nel recupero della lista', 500, { details: err.message });
    }
};

// POST crea nuova lista
exports.createList = async (req, res) => {
    try {
        const { name } = req.body;
        const userId = req.user.userId; // Preso dal token JWT
        const newList = await List.create(name, userId);
        return successResponse(res, newList, 'Lista creata con successo', 201);
    } catch (err) {
        console.error(err);
        return errorResponse(res, 'Errore nella creazione della lista', 500, { details: err.message });
    }
};

// PATCH aggiorna lista
exports.updateList = async (req, res) => {
    try {
        const listId = req.params.id;
        const userId = req.user.userId; // Preso dal token JWT
        const { name } = req.body;

        // Verifica che la lista appartenga all'utente autenticato
        const list = await List.findById(listId);
        if (list && list.user_id !== userId) {
            return errorResponse(res, 'Non autorizzato a modificare questa lista', 403);
        }

        const updatedList = await List.update(listId, { name });
        return successResponse(res, updatedList, 'Lista aggiornata con successo');
    } catch (err) {
        console.error(err);
        return errorResponse(res, "Errore nell'aggiornamento della lista", 500, { details: err.message });
    }
};

// DELETE elimina lista
exports.deleteList = async (req, res) => {
    try {
        const listId = req.params.id;
        const userId = req.user.userId; // Preso dal token JWT

        const list = await List.findById(listId);
        if (!list) {
            return errorResponse(res, 'Lista non trovata', 404);
        }

        if (list.user_id !== userId) {
            return errorResponse(res, 'Non autorizzato a eliminare questa lista', 403);
        }

        await List.remove(listId);
        return successResponse(res, null, 'Lista eliminata con successo', 200);
    } catch (err) {
        console.error(err);
        return errorResponse(res, 'Errore nella cancellazione della lista', 500, { details: err.message });
    }
};

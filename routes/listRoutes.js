const express = require('express');
const router = express.Router();
const listController = require('../controllers/listController');


// GET /api/lists
router.get('/', listController.getAllLists);


// GET /api/lists/:id
router.get('/:id', listController.getListById);


// POST /api/lists
router.post('/', listController.createList);


// PATCH /api/lists/:id
router.patch('/:id', listController.updateList);

// DELETE /api/lists/:id
router.delete('/:id', listController.deleteList);


module.exports = router;

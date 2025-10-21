const express = require('express');
const { createToDo, getAllToDo, deleteToDo, updateToDo } = require('../controller/todo.controller');
const router = express.Router();

router.post('/todo/create',createToDo)
router.get('/todo/fetch',getAllToDo)
router.put('/todo/update/:id',updateToDo)
router.delete('/todo/delete/:id',deleteToDo)

module.exports = router;
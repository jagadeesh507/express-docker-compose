const express = require('express');
const router = express.Router();
const Todo = require('../modals/Todos');

router
  .route('/')
  .get(async (req, res) => {
    const todos = await Todo.find();
    res.json(todos);
  })
  .post(async (req, res) => {
    const newTodo = new Todo({
      title: req.body.title,
      completed: req.body.completed || false,
    });
    const savedTodo = await newTodo.save();
    res.status(201).json(savedTodo);
  });

router
  .route('/:id')
  .delete(async (req, res) => {
    const deletedTodo = await Todo.deleteOne({ _id: req.params.id });
    if (deletedTodo.deletedCount === 0) {
      return res.status(404).json({ message: 'Todo not found' });
    }
    res.status(200).json({ message: 'Todo deleted successfully' });
  })
  .put(async (req, res) => {
    const updatedTodo = await Todo.findByIdAndUpdate(req.params.id, {
      title: req.body.title,
      completed: req.body.completed,
    });
    res.status(200).json({ message: 'Todo updated successfully' });
  });

module.exports = router;

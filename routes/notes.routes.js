
const express = require('express');
const router = express.Router();
const Notes = require('../models/notes.model');

router.post('/', (req, res) => {
  const { title, body } = req.body;
  if (!title) {
    return res.status(400).json({ error: 'Title is required' });
  }
  const note = Notes.create({ title, body });
  res.status(201).json(note);
});

router.get('/', (req, res) => {
  res.json(Notes.getAll());
});

router.get('/:id', (req, res) => {
  const note = Notes.getById(req.params.id);
  if (!note) return res.status(404).json({ error: 'Note not found' });
  res.json(note);
});

router.put('/:id', (req, res) => {
  const existing = Notes.getById(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Note not found' });

  const { title, body } = req.body;
  const note = Notes.update(req.params.id, {
    title: title ?? existing.title,
    body: body ?? existing.body,
  });
  res.json(note);
});

router.delete('/:id', (req, res) => {
  const deleted = Notes.remove(req.params.id);
  if (!deleted) return res.status(404).json({ error: 'Note not found' });
  res.status(204).send();
});

module.exports = router;
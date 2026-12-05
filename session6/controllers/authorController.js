// CONTROLLER: reads req, calls the Model, sends res. No SQL here.
const authorModel = require('../models/authorModel');

// GET /authors
async function getAllAuthors(req, res) {
  try {
    const authors = await authorModel.getAllAuthors();
    res.status(200).json(authors);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}

// GET /authors/:id
async function getAuthorById(req, res) {
  const authorId = parseInt(req.params.id);
  if (isNaN(authorId)) return res.status(400).json({ error: 'Invalid id' });
  try {
    const author = await authorModel.getAuthorById(authorId);
    if (author === null) return res.status(404).json({ error: 'Not found' });
    res.status(200).json(author);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}

// POST /authors
async function createAuthor(req, res) {
  try {
    const newAuthor = await authorModel.createAuthor(req.body.id, req.body.name);
    res.status(201).json(newAuthor);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}

// PUT /authors/:id
async function updateAuthor(req, res) {
  const authorId = parseInt(req.params.id);
  if (isNaN(authorId)) return res.status(400).json({ error: 'Invalid id' });
  try {
    const author = await authorModel.updateAuthor(authorId, req.body.name);
    if (author === null) return res.status(404).json({ error: 'Not found' });
    res.status(200).json(author);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}

// DELETE /authors/:id
async function deleteAuthor(req, res) {
  const authorId = parseInt(req.params.id);
  if (isNaN(authorId)) return res.status(400).json({ error: 'Invalid id' });
  try {
    const deleted = await authorModel.deleteAuthor(authorId);
    if (deleted === false) return res.status(404).json({ error: 'Not found' });
    res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}

module.exports = {
  getAllAuthors,
  getAuthorById,
  createAuthor,
  updateAuthor,
  deleteAuthor
};

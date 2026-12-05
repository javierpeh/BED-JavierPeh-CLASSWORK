// CONTROLLER: reads req, calls the Model, sends res. No SQL here.
const bookModel = require('../models/bookModel');

// GET /books  (and GET /books?title=...)
async function getAllBooks(req, res) {
  try {
    const books = await bookModel.getAllBooks(req.query.title);
    res.status(200).json(books);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}

// GET /books/:isbn
async function getBookByIsbn(req, res) {
  try {
    const book = await bookModel.getBookByIsbn(req.params.isbn);
    if (book === null) return res.status(404).json({ error: 'Not found' });
    res.status(200).json(book);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}

// POST /books
async function createBook(req, res) {
  const { isbn, title, yearPublish, publisherId, bookCat, authorId } = req.body;
  try {
    const newBook = await bookModel.createBook(isbn, title, yearPublish, publisherId, bookCat, authorId);
    res.status(201).json(newBook);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}

module.exports = {
  getAllBooks,
  getBookByIsbn,
  createBook
};

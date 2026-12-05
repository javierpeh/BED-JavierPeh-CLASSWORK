require('dotenv').config();

const express = require('express');
const app = express();
app.use(express.json());

const bookController = require('./controllers/bookController');
const bookCopyController = require('./controllers/bookCopyController');
const authorController = require('./controllers/authorController');
const publisherController = require('./controllers/publisherController');

// Session 1 routes (no database)
app.get('/', (req, res) => {
  res.send('Welcome to the Book Category API');
});

app.get('/categories', (req, res) => {
  res.json([
    { id: 1, name: 'Fiction' },
    { id: 2, name: 'Non-Fiction' },
    { id: 3, name: 'Biography' }
  ]);
});

app.get('/about', (req, res) => {
  res.send('Hi, I am Javier from IT03. I am learning backend development. This is my first API!');
});

// Publisher routes
app.get('/publishers', publisherController.getAllPublishers);
app.get('/publishers/:id', publisherController.getPublisherById);
app.post('/publishers', publisherController.createPublisher);
app.put('/publishers/:id', publisherController.updatePublisher);
app.delete('/publishers/:id', publisherController.deletePublisher);

// Author routes
app.get('/authors', authorController.getAllAuthors);
app.get('/authors/:id', authorController.getAuthorById);
app.post('/authors', authorController.createAuthor);
app.put('/authors/:id', authorController.updateAuthor);
app.delete('/authors/:id', authorController.deleteAuthor);

// Book routes
app.get('/books', bookController.getAllBooks);
app.get('/books/:isbn', bookController.getBookByIsbn);
app.post('/books', bookController.createBook);

// BookCopy routes
app.get('/books/:isbn/copies/:copyNo', bookCopyController.getCopy);
app.put('/books/:isbn/copies/:copyNo', bookCopyController.updateRate);
app.delete('/books/:isbn/copies/:copyNo', bookCopyController.deleteCopy);
app.put('/books/:isbn/copies/:copyNo/rent', bookCopyController.rentCopy);
app.put('/books/:isbn/copies/:copyNo/return', bookCopyController.returnCopy);
app.post('/books/:isbn/copies', bookCopyController.createCopy);

app.listen(3000, () => {
  console.log('Listening on port 3000');
});

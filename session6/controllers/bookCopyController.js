// CONTROLLER: reads req, calls the Model, sends res. No SQL here.
const Joi = require('joi');
const bookCopyModel = require('../models/bookCopyModel');
const bookModel = require('../models/bookModel');

const copySchema = Joi.object({
  isbn: Joi.string().length(10).required(),
  copyNo: Joi.number().integer().min(1).required()
});

const addCopySchema = Joi.object({
  isbn: Joi.string().length(10).required(),
  copyNo: Joi.number().integer().min(1).required(),
  rentalRate: Joi.number().min(2.5).required()
})

// GET /books/:isbn/copies/:copyNo
async function getCopy(req, res) {
  try {
    const copy = await bookCopyModel.getCopy(req.params.isbn, req.params.copyNo);
    if (copy === null) return res.status(404).json({ error: 'Not found' });
    res.status(200).json(copy);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}

// PUT /books/:isbn/copies/:copyNo
async function updateRate(req, res) {
  try {
    const copy = await bookCopyModel.updateRate(req.params.isbn, req.params.copyNo, req.body.rentalRate);
    if (copy === null) return res.status(404).json({ error: 'Not found' });
    res.status(200).json(copy);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}

// DELETE /books/:isbn/copies/:copyNo
async function deleteCopy(req, res) {
  try {
    const deleted = await bookCopyModel.deleteCopy(req.params.isbn, req.params.copyNo);
    if (deleted === false) return res.status(404).json({ error: 'Not found' });
    res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}

// PUT /books/:isbn/copies/:copyNo/rent
async function rentCopy(req, res) {
  const { error, value } = copySchema.validate(req.params);
  if (error) return res.status(400).json({ error: error.details[0].message });
  try {
    const available = await bookCopyModel.checkAvailable(value.isbn, value.copyNo);
    if (available === null) return res.status(404).json({ error: 'Not found' });
    if (available === false) return res.status(409).json({ error: 'Copy is already rented' });
    await bookCopyModel.markRented(value.isbn, value.copyNo);
    res.status(200).json({ ISBN: value.isbn, copyNo: value.copyNo, Status: 'M' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}

// PUT /books/:isbn/copies/:copyNo/return
async function returnCopy(req, res) {
  const { error, value } = copySchema.validate(req.params);
  if (error) return res.status(400).json({ error: error.details[0].message });
  try {
    const available = await bookCopyModel.checkAvailable(value.isbn, value.copyNo);
    if (available === null) return res.status(404).json({ error: 'Not found' });
    if (available === true) return res.status(409).json({ error: 'Copy is not rented' });
    await bookCopyModel.markReturned(value.isbn, value.copyNo);
    res.status(200).json({ ISBN: value.isbn, copyNo: value.copyNo, Status: 'D' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}

// Fix-it: 
// 1. Status code is 500
// 2. const copy = await bookCopyModel.addCopy(value.isbn, value.copyNo, value.rentalRate), the code fails on the INSERT into BookCopy because ISBN 0000000099 does not exist, which throws an error caught by the catch block.
// 3. Add const book = await bookModel.getBookByIsbn(value.isbn) and if (book === null) return res.status(404).json({ error: 'Not found' }); inside the try block before const copy = await bookCopyModel.addCopy(value.isbn, value.copyNo, value.rentalRate).
async function createCopy(req, res) {
  const body = req.body || {};            // no JSON body? still a 400
  const { error, value } = addCopySchema.validate({
    isbn: req.params.isbn,                // from the URL
    copyNo: body.copyNo,                  // from the body
    rentalRate: body.rentalRate,          // from the body
  });
  if (error) return res.status(400).json({ error: error.details[0].message });
  try {
    const book = await bookModel.getBookByIsbn(value.isbn);
    if (book === null) return res.status(404).json({ error: 'Not found' });

    const existing = await bookCopyModel.getCopy(value.isbn, value.copyNo);
    if (existing !== null) return res.status(409).json({ error: 'Copy already exists' });

    const copy = await bookCopyModel.addCopy(value.isbn, value.copyNo, value.rentalRate);
    res.status(201).json(copy);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}

module.exports = {
  getCopy,
  updateRate,
  deleteCopy,
  rentCopy,
  returnCopy,
  createCopy
};

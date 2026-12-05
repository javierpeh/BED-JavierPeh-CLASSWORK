// CONTROLLER: reads req, calls the Model, sends res. No SQL here.
const Joi = require('joi');
const bookCopyModel = require('../models/bookCopyModel');

const copySchema = Joi.object({
  isbn: Joi.string().length(10).required(),
  copyNo: Joi.number().integer().min(1).required()
});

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

module.exports = {
  getCopy,
  updateRate,
  deleteCopy,
  rentCopy,
  returnCopy
};

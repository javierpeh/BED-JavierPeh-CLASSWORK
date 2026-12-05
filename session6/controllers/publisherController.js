// CONTROLLER: reads req, calls the Model, sends res. No SQL here.
const publisherModel = require('../models/publisherModel');

// GET /publishers
async function getAllPublishers(req, res) {
  try {
    const publishers = await publisherModel.getAllPublishers();
    res.status(200).json(publishers);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}

// GET /publishers/:id
async function getPublisherById(req, res) {
  const publisherId = parseInt(req.params.id);
  if (isNaN(publisherId)) return res.status(400).json({ error: 'id must be a number' });
  try {
    const publisher = await publisherModel.getPublisherById(publisherId);
    if (publisher === null) return res.status(404).json({ error: 'Not found' });
    res.status(200).json(publisher);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}

// POST /publishers
async function createPublisher(req, res) {
  try {
    const newPublisher = await publisherModel.createPublisher(req.body.id, req.body.name);
    res.status(201).json(newPublisher);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}

// PUT /publishers/:id
async function updatePublisher(req, res) {
  try {
    const updated = await publisherModel.updatePublisher(parseInt(req.params.id), req.body.name);
    if (updated === false) return res.status(404).json({ error: 'Not found' });
    res.status(200).json({ updated: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}

// DELETE /publishers/:id
async function deletePublisher(req, res) {
  try {
    const deleted = await publisherModel.deletePublisher(parseInt(req.params.id));
    if (deleted === false) return res.status(404).json({ error: 'Not found' });
    res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}

module.exports = {
  getAllPublishers,
  getPublisherById,
  createPublisher,
  updatePublisher,
  deletePublisher
};

// MODEL: only talks to the database (all the SQL lives here).
const sql = require('mssql');
const dbConfig = require('../dbConfig');

// returns: an array of publisher rows
async function getAllPublishers() {
  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const result = await connection.request().query('SELECT PublisherID, Name FROM Publisher');
    return result.recordset;
  } finally {
    if (connection) await connection.close();
  }
}

// returns: one publisher row, or null if not found
async function getPublisherById(id) {
  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const request = connection.request();
    request.input('id', id);
    const result = await request.query(
      'SELECT PublisherID, Name FROM Publisher WHERE PublisherID = @id'
    );
    if (!result.recordset[0]) return null;
    return result.recordset[0];
  } finally {
    if (connection) await connection.close();
  }
}

// returns: the newly inserted publisher row
async function createPublisher(id, name) {
  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const request = connection.request();
    request.input('id', id);
    request.input('name', name);
    const result = await request.query(
      'INSERT INTO Publisher (PublisherID, Name) OUTPUT INSERTED.* VALUES (@id, @name)'
    );
    return result.recordset[0];
  } finally {
    if (connection) await connection.close();
  }
}

// returns: true if updated, false if not found
async function updatePublisher(id, name) {
  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const request = connection.request();
    request.input('id', id);
    request.input('name', name);
    const result = await request.query('UPDATE Publisher SET Name = @name WHERE PublisherID = @id');
    return result.rowsAffected[0] > 0;
  } finally {
    if (connection) await connection.close();
  }
}

// returns: true if deleted, false if not found
async function deletePublisher(id) {
  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const request = connection.request();
    request.input('id', id);
    const result = await request.query('DELETE FROM Publisher WHERE PublisherID = @id');
    return result.rowsAffected[0] > 0;
  } finally {
    if (connection) await connection.close();
  }
}

module.exports = {
  getAllPublishers,
  getPublisherById,
  createPublisher,
  updatePublisher,
  deletePublisher
};

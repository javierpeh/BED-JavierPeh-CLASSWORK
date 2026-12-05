// MODEL: only talks to the database (all the SQL lives here).
const sql = require('mssql');
const dbConfig = require('../dbConfig');

// was inside app.get('/authors')
// returns: an array of author rows
async function getAllAuthors() {
  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const result = await connection.request().query('SELECT AuthorID, Name FROM Author');
    return result.recordset;
  } finally {
    if (connection) await connection.close();
  }
}

// was inside app.get('/authors/:id')
// returns: one author row, or null if not found
async function getAuthorById(id) {
  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const request = connection.request();
    request.input('id', id);
    const result = await request.query(
      'SELECT AuthorID, Name FROM Author WHERE AuthorID = @id'
    );
    if (result.recordset.length === 0) return null;
    return result.recordset[0];
  } finally {
    if (connection) await connection.close();
  }
}

// was inside app.post('/authors')
// returns: the newly inserted author row
async function createAuthor(id, name) {
  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const request = connection.request();
    request.input('id', id);
    request.input('name', name);
    const result = await request.query(
      'INSERT INTO Author (AuthorID, Name) OUTPUT INSERTED.* VALUES (@id, @name)'
    );
    return result.recordset[0];
  } finally {
    if (connection) await connection.close();
  }
}

// was inside app.put('/authors/:id')
// returns: the updated author row, or null if not found
async function updateAuthor(id, name) {
  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const request = connection.request();
    request.input('id', id);
    request.input('name', name);
    const result = await request.query(
      'UPDATE Author SET Name = @name OUTPUT INSERTED.* WHERE AuthorID = @id'
    );
    if (result.rowsAffected[0] === 0) return null;
    return result.recordset[0];
  } finally {
    if (connection) await connection.close();
  }
}

// was inside app.delete('/authors/:id')
// returns: true if deleted, false if not found
async function deleteAuthor(id) {
  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const request = connection.request();
    request.input('id', id);
    const result = await request.query('DELETE FROM Author WHERE AuthorID = @id');
    return result.rowsAffected[0] > 0;
  } finally {
    if (connection) await connection.close();
  }
}

module.exports = {
  getAllAuthors,
  getAuthorById,
  createAuthor,
  updateAuthor,
  deleteAuthor
};

const db = require('../db');
 
function getAll() {
  return db
    .prepare('SELECT * FROM notes ORDER BY updated_at DESC')
    .all();
}
 
function getById(id) {
  return db
    .prepare('SELECT * FROM notes WHERE id = ?')
    .get(id);
}
 
function create({ title, body }) {
  const result = db
    .prepare('INSERT INTO notes (title, body) VALUES (?, ?)')
    .run(title, body || '');
  return getById(result.lastInsertRowid); 
}
 
function update(id, { title, body }) {
  db.prepare(
    `UPDATE notes
     SET title = ?, body = ?, updated_at = datetime('now')
     WHERE id = ?`
  ).run(title, body, id);
  return getById(id); 
}
 
function remove(id) {
  const result = db
    .prepare('DELETE FROM notes WHERE id = ?')
    .run(id);
  return result.changes > 0;
}
 
module.exports = { getAll, getById, create, update, remove };


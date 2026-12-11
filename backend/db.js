const path = require('path');
const Database = require('better-sqlite3');

const dbPath = path.join(__dirname, 'database.sqlite');
const db = new Database(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT DEFAULT '',
    category TEXT DEFAULT 'General',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

const countRow = db.prepare('SELECT COUNT(*) AS count FROM items').get();
if (countRow.count === 0) {
  const insert = db.prepare(
    'INSERT INTO items (title, description, category) VALUES (?, ?, ?)'
  );
  insert.run(
    'Sentiment Analysis',
    'Built with HTML, CSS, and JavaScript to analyze sentiment from user-uploaded datasets, classifying text entries into sentiment categories to uncover patterns and insights.',
    'HTML / CSS / JavaScript'
  );
}

module.exports = db;

const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'tasks.db');
const db = new sqlite3.Database(dbPath);

function initializeDatabase() {
  db.serialize(() => {
    db.run(`
      CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'Pending',
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);

    db.get('SELECT COUNT(*) AS count FROM tasks', (err, row) => {
      if (err) {
        console.error('Error checking seeded tasks', err);
        return;
      }

      if (row.count === 0) {
        db.run(
          `INSERT INTO tasks (title, description, status) VALUES (?, ?, ?)` ,
          ['Build Login Page', 'Design a responsive login experience for the portal.', 'Pending']
        );
        db.run(
          `INSERT INTO tasks (title, description, status) VALUES (?, ?, ?)` ,
          ['Prepare Project Docs', 'Document setup and API usage for the assessment.', 'In Progress']
        );
      }
    });
  });
}

function getDb() {
  return db;
}

module.exports = { initializeDatabase, getDb };

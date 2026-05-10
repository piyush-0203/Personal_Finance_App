// database/init.js
// Initialize SQLite database with transactions table

const Database = require('better-sqlite3');
const path = require('path');

// Create/open database file
const dbPath = path.join(__dirname, 'finance.db');
const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');

// Create transactions table
const createTableSQL = `
  CREATE TABLE IF NOT EXISTS transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    amount REAL NOT NULL,
    type TEXT NOT NULL CHECK(type IN ('Income', 'Expense')),
    category TEXT NOT NULL,
    date TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`;

db.exec(createTableSQL);

console.log('✓ Database initialized successfully at:', dbPath);

module.exports = db;

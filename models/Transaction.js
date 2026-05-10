// models/Transaction.js
// Transaction model to handle all database operations

const Database = require('better-sqlite3');
const path = require('path');

// Connect to database
const dbPath = path.join(__dirname, '../database/finance.db');
const db = new Database(dbPath);

class Transaction {
  // Create a new transaction
  static create(title, amount, type, category, date) {
    const stmt = db.prepare(`
      INSERT INTO transactions (title, amount, type, category, date)
      VALUES (?, ?, ?, ?, ?)
    `);
    
    const result = stmt.run(title, amount, type, category, date);
    return result.lastInsertRowid;
  }

  // Get all transactions
  static getAll() {
    const stmt = db.prepare(`
      SELECT * FROM transactions
      ORDER BY date DESC
    `);
    
    return stmt.all();
  }

  // Get transaction by ID
  static getById(id) {
    const stmt = db.prepare(`
      SELECT * FROM transactions WHERE id = ?
    `);
    
    return stmt.get(id);
  }

  // Delete transaction by ID
  static delete(id) {
    const stmt = db.prepare(`
      DELETE FROM transactions WHERE id = ?
    `);
    
    return stmt.run(id);
  }

  // Get summary statistics
  static getSummary() {
    const allTransactions = this.getAll();
    
    let totalIncome = 0;
    let totalExpense = 0;
    
    allTransactions.forEach(transaction => {
      if (transaction.type === 'Income') {
        totalIncome += transaction.amount;
      } else {
        totalExpense += transaction.amount;
      }
    });
    
    const balance = totalIncome - totalExpense;
    
    return {
      totalIncome,
      totalExpense,
      balance,
      transactionCount: allTransactions.length
    };
  }

  // Get expenses by category (for charts)
  static getExpensesByCategory() {
    const stmt = db.prepare(`
      SELECT category, SUM(amount) as total
      FROM transactions
      WHERE type = 'Expense'
      GROUP BY category
      ORDER BY total DESC
    `);
    
    return stmt.all();
  }

  // Get recent transactions (last N)
  static getRecent(limit = 5) {
    const stmt = db.prepare(`
      SELECT * FROM transactions
      ORDER BY date DESC
      LIMIT ?
    `);
    
    return stmt.all(limit);
  }

  // Get monthly expenses
  static getMonthlyExpenses() {
    const stmt = db.prepare(`
      SELECT 
        strftime('%Y-%m', date) as month,
        SUM(amount) as total
      FROM transactions
      WHERE type = 'Expense'
      GROUP BY month
      ORDER BY month DESC
      LIMIT 12
    `);
    
    return stmt.all();
  }
}

module.exports = Transaction;

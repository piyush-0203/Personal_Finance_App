// database/seed.js
// Script to populate the database with sample data

const Database = require('better-sqlite3');
const path = require('path');

// Initialize database
require('./init');

const dbPath = path.join(__dirname, 'finance.db');
const db = new Database(dbPath);

// Sample transaction data
const sampleTransactions = [
  // Income
  { title: 'Monthly Salary', amount: 50000, type: 'Income', category: 'Salary', date: '2024-05-01' },
  { title: 'Freelance Project', amount: 15000, type: 'Income', category: 'Salary', date: '2024-05-05' },
  
  // Expenses - Food
  { title: 'Grocery Shopping', amount: 2500, type: 'Expense', category: 'Food', date: '2024-05-03' },
  { title: 'Restaurant Dinner', amount: 1200, type: 'Expense', category: 'Food', date: '2024-05-07' },
  { title: 'Coffee & Snacks', amount: 450, type: 'Expense', category: 'Food', date: '2024-05-08' },
  
  // Expenses - Travel
  { title: 'Uber Rides', amount: 800, type: 'Expense', category: 'Travel', date: '2024-05-04' },
  { title: 'Petrol', amount: 1500, type: 'Expense', category: 'Travel', date: '2024-05-06' },
  
  // Expenses - Shopping
  { title: 'Clothes Shopping', amount: 3500, type: 'Expense', category: 'Shopping', date: '2024-05-02' },
  { title: 'Online Shopping', amount: 2200, type: 'Expense', category: 'Shopping', date: '2024-05-05' },
  
  // Expenses - Bills
  { title: 'Electricity Bill', amount: 2000, type: 'Expense', category: 'Bills', date: '2024-05-01' },
  { title: 'Internet Bill', amount: 800, type: 'Expense', category: 'Bills', date: '2024-05-01' },
  { title: 'Mobile Bill', amount: 500, type: 'Expense', category: 'Bills', date: '2024-05-01' },
  
  // Other
  { title: 'Movie Tickets', amount: 600, type: 'Expense', category: 'Other', date: '2024-05-09' },
  { title: 'Book Purchase', amount: 350, type: 'Expense', category: 'Other', date: '2024-05-08' },
];

// Insert sample data
const insert = db.prepare(`
  INSERT INTO transactions (title, amount, type, category, date)
  VALUES (?, ?, ?, ?, ?)
`);

try {
  sampleTransactions.forEach(transaction => {
    insert.run(
      transaction.title,
      transaction.amount,
      transaction.type,
      transaction.category,
      transaction.date
    );
  });

  console.log('✓ Sample data inserted successfully!');
  console.log(`✓ Total transactions added: ${sampleTransactions.length}`);
  
  // Display summary
  const summary = db.prepare(`
    SELECT 
      COUNT(*) as count,
      SUM(CASE WHEN type = 'Income' THEN amount ELSE 0 END) as income,
      SUM(CASE WHEN type = 'Expense' THEN amount ELSE 0 END) as expense
    FROM transactions
  `).get();
  
  console.log(`
  📊 Database Summary:
  - Total Transactions: ${summary.count}
  - Total Income: ₹${summary.income}
  - Total Expenses: ₹${summary.expense}
  - Balance: ₹${summary.income - summary.expense}
  `);
} catch (error) {
  console.error('✗ Error inserting sample data:', error);
}

db.close();

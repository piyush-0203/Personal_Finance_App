// routes/transactions.js
// Routes for transaction CRUD operations

const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction');

// GET - Show dashboard with summary
router.get('/', (req, res) => {
  try {
    const summary = Transaction.getSummary();
    const recentTransactions = Transaction.getRecent(5);
    const expensesByCategory = Transaction.getExpensesByCategory();
    
    res.render('index', {
      summary,
      recentTransactions,
      expensesByCategory
    });
  } catch (error) {
    console.error('Error loading dashboard:', error);
    res.status(500).send('Error loading dashboard');
  }
});

// GET - Show all transactions
router.get('/transactions', (req, res) => {
  try {
    const transactions = Transaction.getAll();
    const summary = Transaction.getSummary();
    
    res.render('transactions', {
      transactions,
      summary
    });
  } catch (error) {
    console.error('Error loading transactions:', error);
    res.status(500).send('Error loading transactions');
  }
});

// GET - Show add transaction form
router.get('/add', (req, res) => {
  try {
    const categories = ['Food', 'Travel', 'Shopping', 'Bills', 'Salary', 'Other'];
    
    res.render('add-transaction', {
      categories,
      today: new Date().toISOString().split('T')[0]
    });
  } catch (error) {
    console.error('Error loading add form:', error);
    res.status(500).send('Error loading add form');
  }
});

// POST - Create new transaction
router.post('/add', (req, res) => {
  try {
    const { title, amount, type, category, date } = req.body;
    
    // Validation
    if (!title || !amount || !type || !category || !date) {
      return res.status(400).json({ 
        success: false, 
        message: 'All fields are required' 
      });
    }
    
    // Create transaction
    Transaction.create(title, parseFloat(amount), type, category, date);
    
    res.json({ 
      success: true, 
      message: 'Transaction added successfully' 
    });
  } catch (error) {
    console.error('Error creating transaction:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error creating transaction' 
    });
  }
});

// POST - Delete transaction
router.post('/delete/:id', (req, res) => {
  try {
    const id = req.params.id;
    
    const transaction = Transaction.getById(id);
    if (!transaction) {
      return res.status(404).json({ 
        success: false, 
        message: 'Transaction not found' 
      });
    }
    
    Transaction.delete(id);
    
    res.json({ 
      success: true, 
      message: 'Transaction deleted successfully' 
    });
  } catch (error) {
    console.error('Error deleting transaction:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error deleting transaction' 
    });
  }
});

// GET - API for monthly expenses (for charts)
router.get('/api/monthly-expenses', (req, res) => {
  try {
    const monthlyData = Transaction.getMonthlyExpenses();
    
    res.json(monthlyData);
  } catch (error) {
    console.error('Error fetching monthly expenses:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching data' 
    });
  }
});

module.exports = router;

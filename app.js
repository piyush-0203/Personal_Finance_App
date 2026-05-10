// app.js
// Main Express server file for the Personal Finance App

const express = require('express');
const path = require('path');
const transactionRoutes = require('./routes/transactions');

// Initialize Express app
const app = express();
const PORT = 3000;

// Middleware setup
// Parse incoming request bodies
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve static files (CSS, JS, images)
app.use(express.static(path.join(__dirname, 'public')));

// Set view engine to EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Routes
app.use('/', transactionRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).render('error', { 
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err : {}
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).render('404', { 
    path: req.path 
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`
  ✓ Personal Finance App is running!
  ✓ Open http://localhost:${PORT} in your browser
  ✓ Press Ctrl+C to stop the server
  `);
});

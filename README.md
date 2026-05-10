# 💰 Personal Finance App

A simple, modern personal finance web application built with Node.js, Express, and SQLite. Track your income, expenses, and manage your finances with an easy-to-use interface.

## 📋 Features

- **Dashboard**: View your total balance, income, expenses, and recent transactions
- **Add Transactions**: Easily record income and expenses with categories
- **Transaction Management**: View all transactions and delete them if needed
- **Categories**: Organize transactions into categories (Food, Travel, Shopping, Bills, Salary, Other)
- **Charts**: Visual representation of expenses by category
- **Responsive Design**: Works great on desktop, tablet, and mobile devices
- **Modern UI**: Clean and intuitive user interface with smooth animations

## 🛠️ Tech Stack

- **Backend**: Node.js with Express.js
- **Database**: SQLite (better-sqlite3)
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Templating**: EJS
- **Charts**: Chart.js

## 📁 Folder Structure

```
node-js-app/
├── app.js                    # Main Express server
├── package.json              # Dependencies and scripts
├── .gitignore               # Git ignore file
│
├── public/                   # Static files (served to browser)
│   ├── css/
│   │   └── style.css        # All CSS styles
│   └── js/
│       └── main.js          # Client-side JavaScript
│
├── views/                    # EJS templates
│   ├── layout/
│   │   ├── header.ejs       # Navigation header
│   │   └── footer.ejs       # Footer
│   ├── index.ejs            # Dashboard page
│   ├── transactions.ejs      # Transaction list page
│   ├── add-transaction.ejs   # Add transaction form
│   ├── 404.ejs              # 404 error page
│   └── error.ejs            # Error page
│
├── routes/                   # Express routes
│   └── transactions.js       # Transaction CRUD routes
│
├── models/                   # Database models
│   └── Transaction.js        # Transaction model with database operations
│
└── database/                 # Database files
    ├── init.js              # Database initialization
    ├── seed.js              # Sample data script
    └── finance.db           # SQLite database (created after first run)
```

## 🚀 Getting Started

### Prerequisites

- Node.js (version 12 or higher)
- npm (comes with Node.js)
- A terminal/command prompt

### Installation Steps

1. **Navigate to the project directory:**
   ```bash
   cd /path/to/node-js-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Initialize the database:**
   ```bash
   node database/init.js
   ```

4. **(Optional) Add sample data:**
   ```bash
   npm run seed
   ```
   This will populate the database with sample transactions so you can see how the app works.

5. **Start the application:**
   ```bash
   npm start
   ```

6. **Open in your browser:**
   - Go to `http://localhost:3000`
   - You should see the Personal Finance App dashboard!

### Development Mode (with auto-reload)

If you want the server to automatically reload when you make changes:

```bash
npm run dev
```

This uses `nodemon` to watch for file changes and restart the server automatically.

## 💡 How It Works

### Architecture Overview

```
User Browser
    ↓
    ├─ HTTP Request
    ↓
Express Server (app.js)
    ├─ Route Handler (routes/transactions.js)
    ├─ Data Processing (models/Transaction.js)
    ├─ Database Query (database/finance.db)
    ↓
EJS Template Rendering (views/*.ejs)
    ↓
HTML Response
    ├─ CSS Styling (public/css/style.css)
    ├─ JavaScript (public/js/main.js)
    ↓
Display in Browser
```

### Frontend to Backend Communication

1. **Form Submission**: When you fill out the "Add Transaction" form and click submit
2. **AJAX Request**: JavaScript sends the form data as JSON to the server
3. **Server Processing**: Express receives the request and validates the data
4. **Database Operation**: Transaction model saves data to SQLite database
5. **Response**: Server sends back success/error message
6. **Page Update**: JavaScript updates the page or redirects to transactions list

### Database Structure

The app uses a single `transactions` table with the following columns:

| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER | Unique transaction ID (auto-increment) |
| title | TEXT | Transaction description |
| amount | REAL | Transaction amount in Rupees |
| type | TEXT | Either "Income" or "Expense" |
| category | TEXT | Transaction category |
| date | TEXT | Transaction date (YYYY-MM-DD) |
| created_at | DATETIME | When record was created |

## 📖 Important Files Explained

### `app.js` - The Main Server
- Sets up the Express server
- Configures middleware (body parsing, static files)
- Sets up EJS as the view engine
- Defines routes and error handling
- Listens on port 3000

### `routes/transactions.js` - API Endpoints
- `GET /` - Show dashboard
- `GET /transactions` - Show all transactions
- `GET /add` - Show add transaction form
- `POST /add` - Create new transaction (AJAX)
- `POST /delete/:id` - Delete transaction (AJAX)
- `GET /api/monthly-expenses` - Get chart data

### `models/Transaction.js` - Database Operations
Contains methods:
- `create()` - Insert new transaction
- `getAll()` - Fetch all transactions
- `getById()` - Find transaction by ID
- `delete()` - Remove transaction
- `getSummary()` - Calculate totals
- `getExpensesByCategory()` - For charts
- `getRecent()` - Get latest transactions
- `getMonthlyExpenses()` - For monthly chart

### `views/*.ejs` - HTML Templates
- **index.ejs**: Dashboard with summary cards and recent transactions
- **transactions.ejs**: Table view of all transactions
- **add-transaction.ejs**: Form to add new transactions
- **layout/header.ejs**: Navigation bar (included in all pages)
- **layout/footer.ejs**: Footer (included in all pages)

### `public/css/style.css` - Styling
- Uses CSS Grid and Flexbox for responsive design
- Color scheme with CSS variables (easy to customize)
- Mobile-first responsive design
- Smooth animations and transitions

## 🎨 Customization

### Change the Port
Edit `app.js` and change:
```javascript
const PORT = 3000;  // Change to your preferred port
```

### Add More Categories
Edit `routes/transactions.js` in the `/add` route:
```javascript
const categories = ['Food', 'Travel', 'Shopping', 'Bills', 'Salary', 'Custom', 'Other'];
```

### Customize Colors
Edit `public/css/style.css` at the top:
```css
:root {
  --primary-color: #667eea;      /* Change these colors */
  --secondary-color: #764ba2;
  --success-color: #48bb78;
  --danger-color: #f56565;
  /* ... etc */
}
```

## 🐛 Troubleshooting

### Port Already in Use
If port 3000 is already being used, change it in `app.js` or kill the process:
```bash
# On Mac/Linux
lsof -ti:3000 | xargs kill -9

# On Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Database File Not Found
If you get a database error, reinitialize:
```bash
node database/init.js
npm run seed
```

### Dependencies Not Installing
Try clearing npm cache:
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Port 3000 Access Error
Make sure you're using:
```
http://localhost:3000
```
NOT `https://` (that's for production with SSL)

## 📝 Sample Commands

```bash
# Install dependencies
npm install

# Initialize database
node database/init.js

# Add sample data
npm run seed

# Start application
npm start

# Start with auto-reload (development)
npm run dev
```

## 📊 Sample Data Included

When you run `npm run seed`, you'll get:

- **Income**: Monthly salary, freelance work
- **Food Expenses**: Groceries, restaurants, coffee
- **Travel**: Uber, petrol
- **Shopping**: Clothes, online orders
- **Bills**: Electricity, internet, mobile
- **Other**: Movies, books

This helps you see how the app works with real data!

## 🔒 Security Notes

For a production app, you should add:
- Input validation (currently basic)
- SQL injection protection (better-sqlite3 already helps)
- Authentication/login
- HTTPS/SSL certificate
- Environment variables for sensitive data
- Rate limiting

This app is perfect for learning! For production use, add these features.

## 🎓 Learning Points

This app teaches:
- ✓ How to set up an Express.js server
- ✓ How to work with SQLite databases
- ✓ MVC (Model-View-Controller) architecture
- ✓ Template rendering with EJS
- ✓ AJAX requests with Fetch API
- ✓ CSS Grid and Flexbox
- ✓ Responsive design
- ✓ Form handling and validation
- ✓ REST API basics

## 📄 License

MIT License - Feel free to use this project for learning!

## 🎯 Next Steps to Improve

After running this app, you could:

1. Add user authentication (login/signup)
2. Add edit transaction feature
3. Add budget limits and alerts
4. Add data export (CSV, PDF)
5. Add monthly budgets
6. Add expense forecasting
7. Add multiple user support
8. Deploy to Heroku, Railway, or Vercel

---

**Happy Tracking! 💰**

Made for beginners learning Node.js development.

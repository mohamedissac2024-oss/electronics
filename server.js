import express from 'express';
import cors from 'cors';
import db from './database.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// API Endpoints

// GET /categories
app.get('/categories', (req, res) => {
  db.all('SELECT * FROM categories', [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// GET /categories/:id/products
app.get('/categories/:id/products', (req, res) => {
  const { id } = req.params;
  db.all('SELECT * FROM products WHERE categoryId = ?', [id], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// POST /orders
app.post('/orders', (req, res) => {
  const { customerName, customerEmail, items, total } = req.body;
  const itemsJson = JSON.stringify(items);
  db.run('INSERT INTO orders (customerName, customerEmail, items, total) VALUES (?, ?, ?, ?)', [customerName, customerEmail, itemsJson, total], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ id: this.lastID });
  });
});

// GET /orders
app.get('/orders', (req, res) => {
  db.all('SELECT * FROM orders', [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Example Node.js + Express + MySQL backend
// Install: npm install express mysql2 cors

const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// MySQL connection pool
const pool = mysql.createPool({
  host: 'localhost',
  user: 'your_username',
  password: 'your_password',
  database: 'your_database',
  waitForConnections: true,
  connectionLimit: 10,
});

// POST /order - Place an order with stock validation
app.post('/order', async (req, res) => {
  const { productId, quantity } = req.body;

  try {
    // Start a transaction
    const connection = await pool.getConnection();
    await connection.beginTransaction();

    try {
      // Get current stock from database
      const [rows] = await connection.query(
        'SELECT stock_quantity, product_name FROM products WHERE id = ?',
        [productId]
      );

      if (rows.length === 0) {
        await connection.rollback();
        connection.release();
        return res.status(404).json({ error: 'Product not found' });
      }

      const availableStock = rows[0].stock_quantity;
      const productName = rows[0].product_name;

      // Check if requested quantity exceeds available stock
      if (parseInt(quantity) > availableStock) {
        await connection.rollback();
        connection.release();
        return res.status(400).json({
          error: `Insufficient stock for ${productName}`,
          availableStock: availableStock,
          requestedQuantity: parseInt(quantity)
        });
      }

      // Update stock
      await connection.query(
        'UPDATE products SET stock_quantity = stock_quantity - ? WHERE id = ?',
        [quantity, productId]
      );

      // Insert order
      const [orderResult] = await connection.query(
        'INSERT INTO orders (product_id, quantity, order_date) VALUES (?, ?, NOW())',
        [productId, quantity]
      );

      // Commit transaction
      await connection.commit();
      connection.release();

      res.status(200).json({
        success: true,
        message: 'Order placed successfully',
        orderId: orderResult.insertId,
        remainingStock: availableStock - parseInt(quantity)
      });

    } catch (error) {
      // Rollback on error
      await connection.rollback();
      connection.release();
      throw error;
    }

  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /products/:id - Get product info including stock
app.get('/products/:id', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, product_name, stock_quantity, price FROM products WHERE id = ?',
      [req.params.id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(rows[0]);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

import express from 'express';
import { createServer as createViteServer } from 'vite';
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

// Create a connection pool to MySQL
const pool = mysql.createPool({
  host: process.env.MYSQL_HOST || 'localhost',
  user: process.env.MYSQL_USER || 'root',
  password: process.env.MYSQL_PASSWORD || '',
  database: process.env.MYSQL_DATABASE || 'test',
  port: parseInt(process.env.MYSQL_PORT || '3306'),
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

async function initDatabase() {
  try {
    const connection = await pool.getConnection();
    console.log('Initializing database schema...');

    // Users table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        avatar VARCHAR(255),
        program VARCHAR(255),
        blocked_users JSON DEFAULT (JSON_ARRAY()),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Messages table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS messages (
        id INT AUTO_INCREMENT PRIMARY KEY,
        sender_name VARCHAR(255) NOT NULL,
        recipient_name VARCHAR(255),
        group_name VARCHAR(255),
        text TEXT,
        type ENUM('text', 'file', 'audio', 'schedule') DEFAULT 'text',
        file_size VARCHAR(50),
        duration VARCHAR(50),
        schedule_details JSON,
        is_me BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    connection.release();
    console.log('Database schema initialized successfully.');
  } catch (error) {
    console.error('Failed to initialize database:', error);
  }
}

async function startServer() {
  await initDatabase();
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes FIRST
  app.get('/api/health', async (req, res) => {
    try {
      const connection = await pool.getConnection();
      connection.release();
      res.json({ status: 'ok', database: 'connected' });
    } catch (error) {
      console.error('Database connection failed:', error);
      res.status(500).json({ status: 'error', message: 'Database connection failed' });
    }
  });

  // Get messages for a group or contact
  app.get('/api/messages/:target', async (req, res) => {
    try {
      const { target } = req.params;
      const [rows] = await pool.query(
        'SELECT * FROM messages WHERE group_name = ? OR recipient_name = ? ORDER BY created_at ASC',
        [target, target]
      );
      res.json(rows);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch messages' });
    }
  });

  // Save a new message
  app.post('/api/messages', async (req, res) => {
    try {
      const { sender_name, recipient_name, group_name, text, type, file_size, duration, schedule_details } = req.body;
      const [result] = await pool.query(
        'INSERT INTO messages (sender_name, recipient_name, group_name, text, type, file_size, duration, schedule_details) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [sender_name, recipient_name, group_name, text, type, file_size, duration, JSON.stringify(schedule_details)]
      );
      res.json({ id: (result as any).insertId, status: 'success' });
    } catch (error) {
      console.error('Failed to save message:', error);
      res.status(500).json({ error: 'Failed to save message' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

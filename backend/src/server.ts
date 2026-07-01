import dotenv from 'dotenv';
import app from './app.js';
import { pool } from './db/db.js';

dotenv.config();

const PORT = process.env.PORT || 5000;

// Check database connection and start server
const startServer = async () => {
  try {
    // Verify PostgreSQL connection
    const client = await pool.connect();
    console.log('✅ PostgreSQL Database connected successfully');
    client.release();

    app.listen(PORT, () => {
      console.log(`🚀 Employee Onboarding API server is running on http://localhost:${PORT}`);
      console.log(`📡 Health check available at http://localhost:${PORT}/api/health`);
    });
  } catch (error) {
    console.error('❌ Failed to connect to database or start server:', error);
    // Allow server to start even if DB connection is pending in dev mode
    app.listen(PORT, () => {
      console.log(`⚠️ Server running on http://localhost:${PORT} (Database connection pending/failed)`);
    });
  }
};

startServer();

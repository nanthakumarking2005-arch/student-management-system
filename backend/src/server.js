import dotenv from 'dotenv';
import app from './app.js';
import { pool } from './config/db.js';
import { runtime } from './config/runtime.js';

dotenv.config();

const port = process.env.PORT || 5000;

try {
  await pool.query('SELECT 1');
  runtime.dbAvailable = true;
  runtime.dataMode = 'mysql';
  app.listen(port, () => {
    console.log(`API running on http://localhost:${port}/api`);
  });
} catch (error) {
  runtime.dbAvailable = false;
  runtime.dataMode = 'local-json';
  console.warn(`Failed to connect to MySQL: ${error.message}`);
  console.warn('Starting API with local JSON data. Configure MySQL for production persistence.');
  app.listen(port, () => {
    console.log(`API running on http://localhost:${port}/api`);
  });
}

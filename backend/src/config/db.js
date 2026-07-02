import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import { localQuery } from './localStore.js';
import { runtime } from './runtime.js';

dotenv.config();

export const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'student_management',
  waitForConnections: true,
  connectionLimit: 10,
  namedPlaceholders: true
});

export async function query(sql, params = {}) {
  if (!runtime.dbAvailable) {
    return localQuery(sql, params);
  }

  const [rows] = await pool.execute(sql, params);
  return rows;
}

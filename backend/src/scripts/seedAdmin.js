import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import { query, pool } from '../config/db.js';

dotenv.config();

const name = process.env.ADMIN_NAME || 'System Admin';
const email = process.env.ADMIN_EMAIL || 'admin@example.com';
const password = process.env.ADMIN_PASSWORD || 'Admin@12345';
const role = process.env.ADMIN_ROLE || 'admin';

try {
  const passwordHash = await bcrypt.hash(password, 10);
  await query(
    `INSERT INTO users (name, email, password_hash, role)
     VALUES (:name, :email, :passwordHash, :role)
     ON DUPLICATE KEY UPDATE name = VALUES(name), password_hash = VALUES(password_hash), role = VALUES(role)`,
    { name, email, passwordHash, role }
  );
  console.log(`Admin user ready: ${email}`);
} catch (error) {
  console.error('Failed to seed admin:', error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}

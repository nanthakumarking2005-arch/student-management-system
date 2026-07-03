import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { body } from 'express-validator';
import { query } from '../config/db.js';
import { demoAdmin, demoTeacher, runtime } from '../config/runtime.js';
import { ApiError, asyncHandler } from '../utils/errors.js';
import { validate } from '../middleware/validate.js';

export const loginRules = [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required'),
  validate
];

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (runtime.dataMode === 'local-json') {
    let user = null;
    
    // Check admin credentials
    if (email === demoAdmin.email && password === demoAdmin.password) {
      user = demoAdmin;
    }
    // Check teacher credentials
    else if (email === demoTeacher.email && password === demoTeacher.password) {
      user = demoTeacher;
    }
    
    if (!user) {
      throw new ApiError(401, 'Invalid email or password');
    }

    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET || 'development-secret-change-me', {
      expiresIn: process.env.JWT_EXPIRES_IN || '1d'
    });

    return res.json({
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role }
    });
  }

  const users = await query('SELECT * FROM users WHERE email = :email', { email });
  if (!users.length) throw new ApiError(401, 'Invalid email or password');

  const user = users[0];
  const matches = await bcrypt.compare(password, user.password_hash);
  if (!matches) throw new ApiError(401, 'Invalid email or password');

  const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET || 'development-secret-change-me', {
    expiresIn: process.env.JWT_EXPIRES_IN || '1d'
  });

  res.json({
    token,
    user: { id: user.id, name: user.name, email: user.email, role: user.role }
  });
});

export const me = asyncHandler(async (req, res) => {
  res.json({ user: req.user });
});

export const logout = asyncHandler(async (_req, res) => {
  res.json({ message: 'Logged out successfully' });
});

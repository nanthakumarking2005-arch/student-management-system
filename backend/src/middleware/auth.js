import jwt from 'jsonwebtoken';
import { query } from '../config/db.js';
import { demoAdmin, runtime } from '../config/runtime.js';
import { ApiError } from '../utils/errors.js';

export async function authenticate(req, _res, next) {
  try {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;
    if (!token) throw new ApiError(401, 'Authentication required');

    const payload = jwt.verify(token, process.env.JWT_SECRET || 'development-secret-change-me');

    if (runtime.dataMode === 'local-json') {
      if (payload.id !== demoAdmin.id) throw new ApiError(401, 'User no longer exists');
      req.user = { id: demoAdmin.id, name: demoAdmin.name, email: demoAdmin.email, role: demoAdmin.role };
      return next();
    }

    const users = await query('SELECT id, name, email, role FROM users WHERE id = :id', { id: payload.id });
    if (!users.length) throw new ApiError(401, 'User no longer exists');

    req.user = users[0];
    next();
  } catch (error) {
    next(error.statusCode ? error : new ApiError(401, 'Invalid or expired token'));
  }
}

export function authorize(...roles) {
  return (req, _res, next) => {
    if (!roles.includes(req.user?.role)) return next(new ApiError(403, 'Insufficient permissions'));
    next();
  };
}

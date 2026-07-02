import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { login, loginRules, logout, me } from '../controllers/authController.js';

const router = Router();

router.post('/login', loginRules, login);
router.get('/me', authenticate, me);
router.post('/logout', authenticate, logout);

export default router;

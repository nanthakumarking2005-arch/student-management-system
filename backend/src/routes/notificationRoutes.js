import { Router } from 'express';
import { emailRules, sendNotification } from '../controllers/notificationController.js';

const router = Router();

router.post('/email', emailRules, sendNotification);

export default router;

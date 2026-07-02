import { Router } from 'express';
import { attendanceReport, attendanceRules, markAttendance, monthlyStats } from '../controllers/attendanceController.js';

const router = Router();

router.post('/', attendanceRules, markAttendance);
router.get('/', attendanceReport);
router.get('/monthly-stats', monthlyStats);

export default router;

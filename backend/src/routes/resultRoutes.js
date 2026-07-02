import { Router } from 'express';
import { createResult, listResults, reportCard, reportCardRule, resultRules } from '../controllers/resultController.js';

const router = Router();

router.get('/', listResults);
router.post('/', resultRules, createResult);
router.get('/report-card/:studentId', reportCardRule, reportCard);

export default router;

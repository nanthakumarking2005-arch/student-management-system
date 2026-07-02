import { Router } from 'express';
import { exportExcel, exportPdf } from '../controllers/exportController.js';

const router = Router();

router.get('/:type/pdf', exportPdf);
router.get('/:type/excel', exportExcel);

export default router;

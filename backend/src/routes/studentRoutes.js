import { Router } from 'express';
import { authorize } from '../middleware/auth.js';
import { createStudent, deleteStudent, getStudent, idRule, listStudents, studentRules, updateStudent } from '../controllers/studentController.js';

const router = Router();

router.get('/', listStudents);
router.post('/', authorize('admin'), studentRules, createStudent);
router.get('/:id', idRule, getStudent);
router.put('/:id', authorize('admin'), idRule, studentRules, updateStudent);
router.delete('/:id', authorize('admin'), idRule, deleteStudent);

export default router;

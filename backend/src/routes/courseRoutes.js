import { Router } from 'express';
import { authorize } from '../middleware/auth.js';
import { assignStudents, courseIdRule, courseRules, createCourse, deleteCourse, listCourses, updateCourse } from '../controllers/courseController.js';

const router = Router();

router.get('/', listCourses);
router.post('/', authorize('admin'), courseRules, createCourse);
router.put('/:id', authorize('admin'), courseIdRule, courseRules, updateCourse);
router.delete('/:id', authorize('admin'), courseIdRule, deleteCourse);
router.post('/:id/assign', authorize('admin'), courseIdRule, assignStudents);

export default router;

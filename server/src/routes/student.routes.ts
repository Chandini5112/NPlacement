import { Router } from 'express';
import { getProfile, updateProfile, getAllStudents } from '../controllers/student.controller';
import { authMiddleware, roleMiddleware } from '../middleware/auth.middleware';

const router = Router();

router.get('/profile', authMiddleware, roleMiddleware(['STUDENT']), getProfile);
router.put('/profile', authMiddleware, roleMiddleware(['STUDENT']), updateProfile);
router.get('/all', authMiddleware, roleMiddleware(['ADMIN', 'TPO']), getAllStudents);

export default router;

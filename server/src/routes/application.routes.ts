import { Router } from 'express';
import { applyForJob, getMyApplications, getJobApplications, updateApplicationStatus } from '../controllers/application.controller';
import { authMiddleware, roleMiddleware } from '../middleware/auth.middleware';

const router = Router();

router.post('/apply', authMiddleware, roleMiddleware(['STUDENT']), applyForJob);
router.get('/my', authMiddleware, roleMiddleware(['STUDENT']), getMyApplications);
router.get('/job/:jobId', authMiddleware, roleMiddleware(['TPO']), getJobApplications);
router.put('/:id/status', authMiddleware, roleMiddleware(['TPO']), updateApplicationStatus);

export default router;

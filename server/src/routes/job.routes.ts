import { Router } from 'express';
import { createJob, getAllJobs, getEligibleJobs, updateJob, deleteJob } from '../controllers/job.controller';
import { authMiddleware, roleMiddleware } from '../middleware/auth.middleware';

const router = Router();

router.post('/', authMiddleware, roleMiddleware(['TPO']), createJob);
router.get('/all', authMiddleware, roleMiddleware(['ADMIN', 'TPO']), getAllJobs);
router.get('/eligible', authMiddleware, roleMiddleware(['STUDENT']), getEligibleJobs);
router.put('/:id', authMiddleware, roleMiddleware(['TPO']), updateJob);
router.delete('/:id', authMiddleware, roleMiddleware(['TPO']), deleteJob);

export default router;

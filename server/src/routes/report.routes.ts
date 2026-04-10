import { Router } from 'express';
import { getPlacementStats, getJobReport } from '../controllers/report.controller';
import { authMiddleware, roleMiddleware } from '../middleware/auth.middleware';

const router = Router();

router.get('/stats', authMiddleware, roleMiddleware(['ADMIN', 'TPO']), getPlacementStats);
router.get('/job/:jobId', authMiddleware, roleMiddleware(['ADMIN', 'TPO']), getJobReport);

export default router;

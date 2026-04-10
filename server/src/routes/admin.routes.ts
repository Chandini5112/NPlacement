import { Router } from 'express';
import { createTPO, getAllTPOs, deleteTPO } from '../controllers/admin.controller';
import { authMiddleware, roleMiddleware } from '../middleware/auth.middleware';

const router = Router();

router.post('/tpo', authMiddleware, roleMiddleware(['ADMIN']), createTPO);
router.get('/tpo', authMiddleware, roleMiddleware(['ADMIN']), getAllTPOs);
router.delete('/tpo/:id', authMiddleware, roleMiddleware(['ADMIN']), deleteTPO);

export default router;

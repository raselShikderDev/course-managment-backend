import { Router } from 'express';
import { userController } from './controller';
import { protect } from '../../middleware/auth';

const router = Router();

router.use(protect);

router.get('/', userController.getAll);
router.get('/me', userController.getMe);
router.patch('/edit', userController.edit);

export default router;

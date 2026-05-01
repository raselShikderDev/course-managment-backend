import { Router } from 'express';
import { enrollmentController } from './controller';
import { protect } from '../../middleware/auth';
import { validateZod } from '../../middleware/validate';
import { enrollmentSchema } from './validation';

const router = Router();

router.use(protect);

router.get('/', enrollmentController.getAll);
router.get('/my', enrollmentController.getMyEnrollments);
router.post('/', validateZod(enrollmentSchema), enrollmentController.enroll);

export default router;

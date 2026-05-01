import { Router } from 'express';
import { enrollmentController } from './controller';
import { enrollmentValidation } from './validation';
import { validate } from '../../middleware/validate';
import { protect } from '../../middleware/auth';

const router = Router();

router.use(protect);

router.get('/', enrollmentController.getAll);
router.get('/my', enrollmentController.getMyEnrollments);
router.post('/', enrollmentValidation, validate, enrollmentController.enroll);

export default router;

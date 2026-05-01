import { Router } from 'express';
import { courseController } from './controller';
import { courseValidation } from './validation';
import { validate } from '../../middleware/validate';
import { protect } from '../../middleware/auth';

const router = Router();

router.get('/', courseController.getAll);
router.get('/:id', courseController.getById);
router.post('/', protect, courseValidation, validate, courseController.create);
router.put('/:id', protect, courseController.update);
router.patch('/:id', protect, courseController.update);
router.delete('/:id', protect, courseController.delete);

export default router;

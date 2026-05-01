import { Router } from 'express';
import { categoryController } from './controller';
import { categoryValidation } from './validation';
import { validate } from '../../middleware/validate';
import { protect } from '../../middleware/auth';

const router = Router();

router.get('/', categoryController.getAll);
router.get('/:id', categoryController.getById);
router.post('/', protect, categoryValidation, validate, categoryController.create);
router.patch('/:id', protect, categoryController.update);
router.delete('/:id', protect, categoryController.delete);

export default router;

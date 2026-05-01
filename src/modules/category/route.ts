import { Router } from 'express';
import { categoryController } from './controller';
import { categorySchema } from './category.validation';
import { protect } from '../../middleware/auth';
import { validateZod } from '../../middleware/validate';

const router = Router();

router.get('/', categoryController.getAll);
router.get('/:id', categoryController.getById);
router.post('/', protect, validateZod(categorySchema), categoryController.create);
router.patch('/:id', protect, categoryController.update);
router.delete('/:id', protect, categoryController.delete);

export default router;

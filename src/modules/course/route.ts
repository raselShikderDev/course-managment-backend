import { Router } from 'express';
import { courseController } from './controller';
import { protect } from '../../middleware/auth';
import { validateZod } from '../../middleware/validate';
import { courseSchema } from './course.validation';

const router = Router();

router.get('/', courseController.getAll);
router.get('/:id', courseController.getById);
router.post('/', protect, validateZod(courseSchema)
, courseController.create);
router.put('/:id', protect, courseController.update);
router.patch('/:id', protect, courseController.update);
router.delete('/:id', protect, courseController.delete);

export default router;

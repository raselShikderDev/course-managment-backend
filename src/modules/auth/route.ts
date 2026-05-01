import { Router } from 'express';
import { authController } from './controller';
import { registerValidation, loginValidation } from './validation';
import { validate } from '../../middleware/validate';

const router = Router();

router.post('/register', registerValidation, validate, authController.register);
router.post('/login', loginValidation, validate, authController.login);

export default router;

import { Router } from 'express';
import { authController } from './controller';
import { validateZod } from '../../middleware/validate';
import { loginSchema, registerSchema } from './validation';

const router = Router();

router.post('/register', validateZod(registerSchema), authController.register);
router.post('/login', validateZod(loginSchema), authController.login);

export default router;

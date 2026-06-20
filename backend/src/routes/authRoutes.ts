import { Router } from 'express';
import { AuthController } from '../controllers/authController';
import { registerValidator, loginValidator } from '../validators/auth';
import { validate } from '../middleware/validate';
import { authenticate } from '../middleware/authMiddleware';

const router = Router();
const controller = new AuthController();

router.post('/register', registerValidator, validate, controller.register);
router.post('/login', loginValidator, validate, controller.login);
router.get('/profile', authenticate, controller.profile);

export default router;

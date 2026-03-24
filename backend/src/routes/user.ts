import { Router } from 'express';
import { register, login, getMe, getAllUsers, getAdminStats } from '../controllers/user.controller';
import { authenticate } from '../middleware/auth';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', authenticate, getMe);
router.get('/stats', authenticate, getAdminStats);
router.get('/', authenticate, getAllUsers);

export default router;

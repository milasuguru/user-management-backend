import { Router } from 'express';
// @ts-ignore
import { register, login, getUserById, getAllUsers, blockUser } from '../controllers/userController';
// @ts-ignore
import { authenticateToken } from '../middlewares/auth';

const router = Router();

router.post('/register', register);
router.post('/login', login);

router.get('/:id', authenticateToken, getUserById);
router.get('/', authenticateToken, getAllUsers);
router.patch('/:id/block', authenticateToken, blockUser);

export default router;
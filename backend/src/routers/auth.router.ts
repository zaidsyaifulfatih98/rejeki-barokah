import { Router } from 'express';
import { login, register, logout, getProfile, getAllUsers } from '../controllers/auth.controller';
import { authLoginValidator } from '../validators/auth.login.validator';
import { authRegisterValidator } from '../validators/auth.register.validator';
import { authenticate, requireAdmin } from '../middleware/auth.middleware';

const authRouter = Router();

authRouter.post('/login', authLoginValidator, login);
authRouter.post('/register', authRegisterValidator, register);
authRouter.post('/logout', logout);
authRouter.get('/profile', authenticate, getProfile);
authRouter.get('/users', authenticate, requireAdmin, getAllUsers);

export default authRouter;

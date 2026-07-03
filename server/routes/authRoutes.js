import express from 'express';
import { forgotPassword, login, logout, profile, register, resetPassword } from '../controllers/authController.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);
router.get('/me', requireAuth, profile);
router.post('/logout', requireAuth, logout);

export default router;

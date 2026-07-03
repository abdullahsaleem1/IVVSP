import express from 'express';
import { register, login, refreshToken, logout, createAdminUser } from '../controllers/auth.controller.js';
import { protect } from '../middleware/auth.middleware.js';
import { authorize } from '../middleware/rbac.middleware.js';

const router = express.Router();

// Public routes
router.post('/register', register);
router.post('/login', login);
router.post('/refresh', refreshToken);
router.post('/logout', logout);

// Protected — super_admin only
router.post('/admin/create', protect, authorize('super_admin'), createAdminUser);

export default router;
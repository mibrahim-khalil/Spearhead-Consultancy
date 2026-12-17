import express from 'express';
import {
  registerStudent,
  loginUser,
  updateStudentProfile,
  getMe
} from '../controllers/auth.controller.js';
import { protect } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post('/register', registerStudent);
router.post('/login', loginUser);
router.get('/me', protect, getMe);
router.put('/profile', protect, updateStudentProfile);

export default router;
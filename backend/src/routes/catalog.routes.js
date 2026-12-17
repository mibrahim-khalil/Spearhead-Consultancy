import express from 'express';
import {
  getPrograms,
  getUniversities,
  createUniversity,
  createProgram,
} from '../controllers/catalog.controller.js';
import { protect, authorize } from '../middlewares/auth.middleware.js';

const router = express.Router();

// Public routes for student discovery & visitor search
router.get('/programs', getPrograms);
router.get('/universities', getUniversities);

// Staff / Admin routes for catalog management (UR-MG-01 & UR-MG-02)
router.post('/universities', protect, authorize('admin', 'manager', 'super_admin', 'counselor'), createUniversity);
router.post('/programs', protect, authorize('admin', 'manager', 'super_admin', 'counselor'), createProgram);

export default router;
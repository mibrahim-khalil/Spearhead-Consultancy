// Exact file location: backend/src/routes/lead.routes.js

import express from 'express';
import {
  createLead,
  getLeads,
  updateLead,
  updateLeadInternal
} from '../controllers/lead.controller.js';
import { protect, authorize } from '../middlewares/auth.middleware.js';

const router = express.Router();

const STAFF_ROLES = ['super_admin', 'manager', 'consultant'];

// Public: enrollment form and consultation modal
router.post('/', createLead);
router.post('/inquiry', createLead);

// Staff: list all leads
router.get('/', protect, authorize(...STAFF_ROLES), getLeads);

// Staff: edit the full lead (Sections A to E and status)
router.put('/:id', protect, authorize(...STAFF_ROLES), updateLead);

// Staff: save only Section E (internal counsellor details) and status
router.put('/:id/internal', protect, authorize(...STAFF_ROLES), updateLeadInternal);

export default router;
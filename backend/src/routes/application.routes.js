import express from 'express';
import {
  createApplication,
  submitApplication,
  getMyApplications,
  listMyApplications,
  getAllApplications,
  listAllApplications,
  updateApplicationStage,
  getApplicationById,
  uploadOfferLetter,
  uploadSwiftDeposit,
  verifySwiftDeposit,
  recordVisaApplied,
  recordVisaOutcome,
  applyRefund,
  confirmRefundReceived,
  completeUniversityRegistration,
} from '../controllers/application.controller.js';
import { protect, authorize } from '../middlewares/auth.middleware.js';
import { upload } from '../middlewares/upload.middleware.js';

const router = express.Router();

// All application routes require JWT authentication
router.use(protect);

// Apply / Submit program application (Student)
router.post('/', submitApplication || createApplication);

// Student: get own applications
router.get('/my', listMyApplications || getMyApplications);
router.get('/my-applications', listMyApplications || getMyApplications);

// Staff: get all applications
router.get('/', authorize('counselor', 'manager', 'admin', 'super_admin'), listAllApplications || getAllApplications);

// Single application details
router.get('/:id', getApplicationById);

// Staff: update stage (triggers Zoho Deal stage progression)
router.put('/:id/stage', authorize('counselor', 'manager', 'admin', 'super_admin'), updateApplicationStage);
router.patch('/:id/stage', authorize('counselor', 'manager', 'admin', 'super_admin'), updateApplicationStage);

// Staff: upload official acceptance/offer letter PDF (Step 4: Offer Received)
router.post('/:id/offer-letter', authorize('counselor', 'manager', 'admin', 'super_admin'), upload.any(), uploadOfferLetter);

// Student: upload SWIFT wire transfer slip (Step 5: SWIFT deposit)
router.post('/:id/swift-deposit', upload.any(), uploadSwiftDeposit);

// Staff: verify SWIFT deposit with University Finance
router.put('/:id/swift-verify', authorize('counselor', 'manager', 'admin', 'super_admin'), verifySwiftDeposit);

// Student or Staff: log visa embassy application details (Step 6: Visa Applied)
router.post('/:id/visa-applied', recordVisaApplied);

// Student or Staff: record Visa Outcome (Step 7: Approved with Visa copy OR Rejected with Refusal letter)
router.post('/:id/visa-outcome', upload.any(), recordVisaOutcome);

// Student or Staff: apply for tuition refund with bank details & 30-day SLA (Step 8B: Refund apply)
router.post('/:id/refund-apply', applyRefund);

// Staff: confirm refund payout received (Step 9B: Refund received -> Complete)
router.put('/:id/refund-received', upload.any(), confirmRefundReceived);

// Staff: mark student registered at University (Step 9A: Register at Uni -> Won)
router.put('/:id/enroll', authorize('counselor', 'manager', 'admin', 'super_admin'), completeUniversityRegistration);

export default router;
import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import {
  uploadDocument,
  getMyDocuments,
  getAllDocuments,
  verifyDocument,
  updateDocumentStatus,
  deleteDocument,
} from '../controllers/document.controller.js';
import { protect, authorize } from '../middlewares/auth.middleware.js';

const router = express.Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadDir = path.join(__dirname, '../../uploads');

// Ensure uploads directory exists on disk
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer Disk Storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `doc-${uniqueSuffix}${ext}`);
  },
});

// File validation (PDF, PNG, JPG, JPEG)
const fileFilter = (req, file, cb) => {
  const allowed = /jpeg|jpg|png|pdf/i;
  const extValid = allowed.test(path.extname(file.originalname).toLowerCase());
  const mimeValid = allowed.test(file.mimetype);

  if (extValid && mimeValid) {
    cb(null, true);
  } else {
    cb(new Error('Only PDF, PNG, JPG, and JPEG files are allowed!'), false);
  }
};

const upload = multer({
  storage,
  limits: { fileSize: 15 * 1024 * 1024 }, // 15MB
  fileFilter,
});

// All routes require authentication
router.use(protect);

// Student routes
router.post('/upload', upload.any(), uploadDocument);
router.get('/my', getMyDocuments);

// Staff / Admin document list
router.get('/', authorize('counselor', 'manager', 'admin'), getAllDocuments);
router.get('/all', authorize('counselor', 'manager', 'admin'), getAllDocuments);

// Document verification endpoints (supporting both PATCH /verify and PUT /status)
router.patch('/:id/verify', authorize('counselor', 'manager', 'admin'), verifyDocument);
router.put('/:id/status', authorize('counselor', 'manager', 'admin'), verifyDocument);
router.patch('/:id/status', authorize('counselor', 'manager', 'admin'), verifyDocument);

router.delete('/:id', deleteDocument);

export default router;
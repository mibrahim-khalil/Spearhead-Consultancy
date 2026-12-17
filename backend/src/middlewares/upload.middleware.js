import multer from 'multer';
import path from 'path';
import fs from 'fs';

// Ensure uploads directories exist
const uploadDir = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const docDir = path.join(uploadDir, 'documents');
if (!fs.existsSync(docDir)) {
  fs.mkdirSync(docDir, { recursive: true });
}

// Configure disk storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const ext = path.extname(file.originalname);
    const baseName = path.basename(file.originalname, ext).replace(/[^a-zA-Z0-9]/g, '_');
    cb(null, `${baseName}-${uniqueSuffix}${ext}`);
  },
});

// Allowed file types: PDF, PNG, JPG, JPEG, DOC, DOCX
const fileFilter = (req, file, cb) => {
  const allowedExts = /jpeg|jpg|png|pdf|doc|docx/;
  const extName = allowedExts.test(path.extname(file.originalname).toLowerCase());
  const mimeType = allowedExts.test(file.mimetype.toLowerCase()) || file.mimetype === 'application/octet-stream';

  if (extName || mimeType) {
    return cb(null, true);
  }
  cb(new Error('Only PDF, JPG, PNG, and DOC/DOCX files are allowed!'), false);
};

// Multer upload instance (15MB file size limit)
export const upload = multer({
  storage,
  limits: { fileSize: 15 * 1024 * 1024 },
  fileFilter,
});

export default upload;
import Document from '../models/Document.js';
import User from '../models/User.js';
import { addDocumentNoteToZohoContact } from '../services/zoho/zohoContact.service.js';

// Helper to normalize documentType
const normalizeDocType = (rawType) => {
  const t = (rawType || '').toLowerCase();
  if (t.includes('transcript')) return 'Transcript';
  if (t.includes('diploma')) return 'Diploma';
  if (t.includes('language')) return 'Language_Certificate';
  if (t.includes('other')) return 'Other';
  return 'Passport';
};

// @desc    Upload a new student document (UR-ST-10, UR-ST-12)
// @route   POST /api/v1/documents/upload OR POST /api/v1/documents
// @access  Private (Student)
export const uploadDocument = async (req, res) => {
  try {
    const file = req.file || (req.files && req.files[0]);

    if (!file) {
      return res.status(400).json({
        success: false,
        message: 'No file received. Please select a valid PDF, PNG, or JPG file.',
      });
    }

    const rawType = req.body.documentType || req.body.type || req.body.category || 'passport';
    const finalDocType = normalizeDocType(rawType);
    const { title, notes } = req.body;

    const fileUrl = `${req.protocol}://${req.get('host')}/uploads/${file.filename}`;
    const detectedMime = file.mimetype || 'application/octet-stream';

    // 1. Check if re-uploading an existing rejected document of this type
    let existingRejected = await Document.findOne({
      $or: [{ student: req.user._id }, { studentId: req.user._id }, { userId: req.user._id }],
      $or: [{ type: finalDocType.toLowerCase() }, { documentType: finalDocType }],
      status: 'rejected',
    });

    let savedDoc;
    if (existingRejected) {
      existingRejected.title = title || file.originalname;
      existingRejected.originalName = file.originalname;
      existingRejected.fileName = file.filename;
      existingRejected.fileUrl = fileUrl;
      existingRejected.mimeType = detectedMime;
      existingRejected.fileType = detectedMime;
      existingRejected.fileSize = file.size || 0;
      existingRejected.status = 'pending';
      existingRejected.verificationStatus = 'pending';
      existingRejected.rejectionReason = '';
      existingRejected.notes = notes || '';
      savedDoc = await existingRejected.save();
    } else {
      savedDoc = await Document.create({
        student: req.user._id,
        studentId: req.user._id,
        userId: req.user._id,
        title: title || file.originalname,
        documentType: finalDocType,
        type: finalDocType.toLowerCase(),
        category: finalDocType,
        originalName: file.originalname,
        fileName: file.filename,
        fileUrl: fileUrl,
        mimeType: detectedMime,
        fileType: detectedMime,
        fileSize: file.size || 0,
        status: 'pending',
        verificationStatus: 'pending',
        rejectionReason: '',
        notes: notes || '',
      });
    }

    // 2. Fetch student user to get Zoho Contact ID
    const studentUser = await User.findById(req.user._id);

    // 3. Post direct file link to Zoho CRM Contact Notes
    if (studentUser?.zohoContactId) {
      try {
        const noteTitle = `Uploaded: ${finalDocType} - ${file.originalname}`;
        const noteContent = `Direct file link: ${fileUrl}\nUploaded at: ${new Date().toLocaleString()}\nStatus: Pending Verification`;
        await addDocumentNoteToZohoContact(studentUser.zohoContactId, noteTitle, noteContent);
      } catch (zohoErr) {
        console.warn('⚠️ Zoho CRM contact note sync warning:', zohoErr.message);
      }
    }

    return res.status(201).json({
      success: true,
      message: 'Document uploaded successfully',
      data: savedDoc,
      document: savedDoc,
    });
  } catch (error) {
    console.error('Document upload controller error:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Error processing document upload',
    });
  }
};

// @desc    Get current student's documents
// @route   GET /api/v1/documents/my
// @access  Private (Student)
export const getMyDocuments = async (req, res) => {
  try {
    const documents = await Document.find({
      $or: [{ student: req.user._id }, { studentId: req.user._id }, { userId: req.user._id }],
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: documents.length,
      data: documents,
      documents: documents,
    });
  } catch (error) {
    console.error('Get my documents error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching your documents',
    });
  }
};

// @desc    Get all documents for staff review (with safe strictPopulate: false)
// @route   GET /api/v1/documents or /api/v1/documents/all
// @access  Private (Staff)
export const getAllDocuments = async (req, res) => {
  try {
    const documents = await Document.find()
      .populate({ path: 'student', select: 'fullName name email phone zohoContactId', strictPopulate: false })
      .populate({ path: 'studentId', select: 'fullName name email phone zohoContactId', strictPopulate: false })
      .populate({ path: 'userId', select: 'fullName name email phone zohoContactId', strictPopulate: false })
      .populate({ path: 'verifiedBy', select: 'name role', strictPopulate: false })
      .sort({ createdAt: -1 });

    // Normalize each document so frontend consistently sees studentId object
    const formatted = documents.map((doc) => {
      const d = doc.toObject ? doc.toObject() : doc;
      const studentObj = d.studentId || d.student || d.userId || {};
      return {
        ...d,
        studentId: studentObj,
        student: studentObj,
        userId: studentObj,
      };
    });

    return res.status(200).json({
      success: true,
      count: formatted.length,
      data: formatted,
      documents: formatted,
    });
  } catch (error) {
    console.error('Get all documents error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching documents',
    });
  }
};

// @desc    Update document verification status, rejection reason & push Note to Zoho CRM
// @route   PATCH /api/v1/documents/:id/verify OR PUT /api/v1/documents/:id/status
// @access  Private (Staff / Manager)
export const verifyDocument = async (req, res) => {
  try {
    const { status, remarks, verificationNotes, rejectionReason, reason, notes } = req.body;
    const document = await Document.findById(req.params.id);

    if (!document) {
      return res.status(404).json({
        success: false,
        message: 'Document not found',
      });
    }

    const rawStatus = (status || 'approved').toLowerCase();
    const isApproved = rawStatus === 'approved' || rawStatus === 'verified';
    const newStatus = isApproved ? 'verified' : 'rejected';

    const comment =
      rejectionReason || reason || verificationNotes || remarks || notes || (isApproved ? 'Approved by staff.' : 'Document was rejected.');

    document.status = newStatus;
    document.verificationStatus = newStatus;
    document.rejectionReason = isApproved ? '' : comment;
    document.remarks = comment;
    document.verificationNotes = comment;
    document.verifiedBy = req.user._id;
    document.verifiedAt = new Date();

    await document.save();

    // Fetch the student user to retrieve their zohoContactId
    const studentOwnerId = document.student || document.studentId || document.userId;
    const studentUser = await User.findById(studentOwnerId);

    // Sync verification note to Zoho CRM Student Contact
    let zohoNoteStatus = 'skipped';
    if (studentUser?.zohoContactId) {
      try {
        const docName = document.documentType || document.type || 'Document';
        const noteTitle = `Document ${newStatus.toUpperCase()}: ${docName}`;
        const noteContent = `Status: ${newStatus.toUpperCase()}\nFile: ${document.fileName || document.originalName || 'File'}\nVerification Note / Reason: ${comment}\nReviewed by: ${req.user.fullName || req.user.name || 'Staff'}\nReviewed at: ${new Date().toLocaleString()}`;

        await addDocumentNoteToZohoContact(studentUser.zohoContactId, noteTitle, noteContent);
        zohoNoteStatus = 'synced';
      } catch (zohoErr) {
        console.warn('⚠️ Zoho Contact note verification sync warning:', zohoErr.message);
        zohoNoteStatus = 'failed: ' + zohoErr.message;
      }
    }

    return res.status(200).json({
      success: true,
      message: `Document status marked as ${newStatus}`,
      data: document,
      document: document,
      zohoNoteStatus,
    });
  } catch (error) {
    console.error('Update document status error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error updating document status',
    });
  }
};

export const updateDocumentStatus = verifyDocument;

// @desc    Delete document
// @route   DELETE /api/v1/documents/:id
// @access  Private
export const deleteDocument = async (req, res) => {
  try {
    const document = await Document.findById(req.params.id);

    if (!document) {
      return res.status(404).json({
        success: false,
        message: 'Document not found',
      });
    }

    const docOwnerId = (document.student || document.studentId || document.userId)?.toString();
    if (
      docOwnerId !== req.user._id.toString() &&
      !['admin', 'manager', 'super_admin'].includes(req.user.role)
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this document',
      });
    }

    await document.deleteOne();

    return res.status(200).json({
      success: true,
      message: 'Document deleted successfully',
    });
  } catch (error) {
    console.error('Delete document error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error deleting document',
    });
  }
};

export default {
  uploadDocument,
  getMyDocuments,
  getAllDocuments,
  verifyDocument,
  updateDocumentStatus,
  deleteDocument,
};
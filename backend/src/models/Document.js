import mongoose from 'mongoose';

const documentSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    title: {
      type: String,
    },
    documentType: {
      type: String,
      default: 'Passport',
    },
    type: {
      type: String,
      enum: [
        'passport',
        'transcript',
        'diploma',
        'language_certificate',
        'cv_resume',
        'motivation_letter',
        'other',
      ],
      default: 'passport',
    },
    category: {
      type: String,
      default: 'Passport',
    },
    fileName: {
      type: String,
      required: true,
    },
    originalName: {
      type: String,
    },
    fileUrl: {
      type: String,
      required: true,
    },
    filePath: {
      type: String,
    },
    fileSize: {
      type: Number,
    },
    mimeType: {
      type: String,
    },
    fileType: {
      type: String,
    },
    status: {
      type: String,
      enum: ['pending', 'verified', 'approved', 'rejected'],
      default: 'pending',
    },
    verificationStatus: {
      type: String,
      default: 'pending',
    },
    rejectionReason: {
      type: String,
      default: '',
    },
    remarks: {
      type: String,
      default: '',
    },
    verificationNotes: {
      type: String,
      default: '',
    },
    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    verifiedAt: {
      type: Date,
    },
    zohoNoteId: {
      type: String,
      default: null,
    },
    notes: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

// Synchronous pre-save hook for Mongoose 7/8 (No `next()` callback needed)
documentSchema.pre('save', function () {
  if (this.student && !this.studentId) this.studentId = this.student;
  if (this.student && !this.userId) this.userId = this.student;
  if (this.studentId && !this.student) this.student = this.studentId;
  if (this.userId && !this.student) this.student = this.userId;
});

export const Document = mongoose.model('Document', documentSchema);
export default Document;
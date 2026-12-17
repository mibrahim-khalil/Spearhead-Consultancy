import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema(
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
    applicant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    program: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Program',
      required: true,
    },
    programId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Program',
    },
    university: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'University',
    },
    universityId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'University',
    },
    intake: {
      type: String,
      default: 'Fall 2025',
    },
    intakeTerm: {
      type: String,
      default: 'Fall 2025',
    },
    stage: {
      type: String,
      enum: [
        'Submitted',
        'Documents Under Review',
        'Under Review',
        'Offer Applied',
        'Forwarded to University',
        'Offer Made',
        'Offer Received',
        'SWIFT Deposit Pending',
        'SWIFT Deposit Paid',
        'Visa Applied',
        'Visa Approved',
        'Enrolled',
        'Visa Rejected',
        'Refund Applied',
        'Refund Received',
        'Completed (Refunded)',
        'Accepted',
        'Rejected',
      ],
      default: 'Documents Under Review',
    },
    status: {
      type: String,
      default: 'Documents Under Review',
    },
    scholarshipPercentage: {
      type: Number,
      default: 0,
    },

    // 1. Offer Letter Details (Step 4: Offer Received -> Download Button)
    offerLetterUrl: {
      type: String,
      default: null,
    },
    offerLetterFileName: {
      type: String,
      default: null,
    },

    // 2. SWIFT Deposit Details (Step 5: SWIFT deposit -> Upload Button)
    swiftReceiptUrl: {
      type: String,
      default: null,
    },
    swiftReceiptFileName: {
      type: String,
      default: null,
    },
    swiftUploadedAt: {
      type: Date,
      default: null,
    },
    swiftVerified: {
      type: Boolean,
      default: false,
    },
    swiftVerifiedAt: {
      type: Date,
      default: null,
    },

    // 3. Visa Application & Tracking Details (Step 6: Visa Applied)
    visaAppliedDate: {
      type: Date,
      default: null,
    },
    visaReferenceNumber: {
      type: String,
      default: null,
    },
    visaConsulate: {
      type: String,
      default: null,
    },

    // 4. Visa Outcome Branching (Step 7: Visa Outcome)
    visaOutcome: {
      type: String,
      enum: ['Pending', 'Approved', 'Rejected'],
      default: 'Pending',
    },
    visaOutcomeDate: {
      type: Date,
      default: null,
    },

    // Branch A: Approved -> Upload Visa Copy -> Register at Uni
    visaCopyUrl: {
      type: String,
      default: null,
    },
    visaCopyFileName: {
      type: String,
      default: null,
    },
    universityRegisteredAt: {
      type: Date,
      default: null,
    },

    // Branch B: Rejected -> Refund Apply (Timeline) -> Refund Received -> Complete
    visaRejectionLetterUrl: {
      type: String,
      default: null,
    },
    visaRejectionLetterFileName: {
      type: String,
      default: null,
    },
    refundAppliedAt: {
      type: Date,
      default: null,
    },
    refundDeadline: {
      type: Date, // Defined Timeline SLA (e.g. 30 Days from rejection)
      default: null,
    },
    refundBankDetails: {
      bankName: { type: String, default: '' },
      accountHolder: { type: String, default: '' },
      accountNumber: { type: String, default: '' },
      iban: { type: String, default: '' },
      swiftCode: { type: String, default: '' },
    },
    refundAmount: {
      type: Number,
      default: 0,
    },
    refundDisbursementProofUrl: {
      type: String,
      default: null,
    },
    refundReceivedAt: {
      type: Date,
      default: null,
    },

    // Zoho Sync Identifiers
    zohoDealId: {
      type: String,
      default: null,
    },
    zohoPlacementCaseId: {
      type: String,
      default: null,
    },

    stageHistory: [
      {
        stage: String,
        updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        note: String,
        timestamp: { type: Date, default: Date.now },
      },
    ],
    notes: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

// Synchronous pre-save hook for Mongoose 7/8 (No `next()` callback)
applicationSchema.pre('save', function () {
  if (this.student && !this.studentId) this.studentId = this.student;
  if (this.studentId && !this.student) this.student = this.studentId;
  if (this.student && !this.applicant) this.applicant = this.student;
  if (this.program && !this.programId) this.programId = this.program;
  if (this.programId && !this.program) this.program = this.programId;
  if (this.university && !this.universityId) this.universityId = this.university;
  if (this.universityId && !this.university) this.university = this.universityId;
  if (this.stage && !this.status) this.status = this.stage;
});

export const Application = mongoose.model('Application', applicationSchema);
export default Application;
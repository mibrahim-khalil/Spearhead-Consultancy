// Exact file location: backend/src/models/Lead.js

import mongoose from 'mongoose';

const YES_NO_PROCESS = ['', 'Yes', 'No', 'In Process'];

const choice = (values) => ({
  type: String,
  enum: { values, message: '{VALUE} is not a valid option' },
  default: ''
});

const leadSchema = new mongoose.Schema(
  {
    referenceNo: { type: String, trim: true, default: '', index: true },
    formType: {
      type: String,
      enum: ['consultation', 'enrollment'],
      default: 'consultation'
    },

    // ── Shared / legacy fields (ConsultationModal still uses these) ──
    name: {
      type: String,
      required: [true, 'Please provide your name'],
      trim: true
    },
    fullName: { type: String, trim: true, default: '' },
    email: {
      type: String,
      required: [true, 'Please provide your email address'],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address']
    },
    phone: { type: String, trim: true, default: '' },
    countryOfInterest: { type: [String], default: ['Turkey'] },
    intendedDegree: {
      type: String,
      trim: true,
      enum: {
        values: [
          "Bachelor's",
          "Master's",
          'PhD',
          'Doctorate',
          'Bachelor',
          'Master',
          'Bachelors',
          'Masters',
          'Diploma',
          'Certificate',
          'Other'
        ],
        message: '{VALUE} is not a valid degree level'
      },
      default: "Bachelor's"
    },
    preferredDiscipline: { type: String, trim: true, default: '' },
    message: { type: String, trim: true, default: '' },
    source: { type: String, default: 'Website Free Consultation Modal' },
    status: {
      type: String,
      enum: ['New', 'Contacted', 'Qualified', 'Converted', 'Closed'],
      default: 'New'
    },
    zohoLeadId: { type: String, default: null },

    // ── Section A: Student Personal Information ──
    fatherName: { type: String, trim: true, default: '' },
    cnic: { type: String, trim: true, default: '' },
    dateOfBirth: { type: String, trim: true, default: '' },
    gender: choice(['', 'Male', 'Female', 'Other']),
    whatsappNumber: { type: String, trim: true, default: '' },
    currentCity: { type: String, trim: true, default: '' },

    // ── Section B: Educational Background ──
    lastQualification: { type: String, trim: true, default: '' },
    lastDegreeProgram: { type: String, trim: true, default: '' },
    passingYear: { type: String, trim: true, default: '' },
    institution: { type: String, trim: true, default: '' },
    obtainedMarks: { type: String, trim: true, default: '' },
    totalMarks: { type: String, trim: true, default: '' },
    studyLevels: { type: [String], default: [] },
    intendedFieldOfStudy: { type: String, trim: true, default: '' },
    preferredUniversity: { type: String, trim: true, default: '' },

    // ── Section C: Study Abroad Document Readiness ──
    documentReadiness: {
      passport: choice(YES_NO_PROCESS),
      matric: choice(YES_NO_PROCESS),
      intermediate: choice(YES_NO_PROCESS),
      bachelorsTranscript: choice(YES_NO_PROCESS),
      mastersTranscript: choice(YES_NO_PROCESS),
      educationalAttested: choice(YES_NO_PROCESS),
      ibcc: choice(YES_NO_PROCESS),
      mofa: choice(YES_NO_PROCESS),
      translated: choice(YES_NO_PROCESS),
      languageCertificate: choice(YES_NO_PROCESS)
    },
    passportExpiryDate: { type: String, trim: true, default: '' },
    languageTestScore: { type: String, trim: true, default: '' },

    // ── Section D: Study Preferences ──
    preferredIntake: choice(['', 'Spring', 'Fall', 'Flexible']),
    preferredStudyLocation: { type: String, trim: true, default: '' },
    scholarshipRequired: choice(['', 'Yes', 'No']),
    preferredStudyLanguage: choice(['', 'English', 'Turkish', 'Either']),
    estimatedBudgetPKR: { type: String, trim: true, default: '' },

    // ── Declaration (replaces wet signatures on the online form) ──
    declarationAccepted: { type: Boolean, default: false },
    signatureName: { type: String, trim: true, default: '' },
    declarationAcceptedAt: { type: Date, default: null },

    // ── Section E: Internal Counsellor Information (staff only) ──
    internal: {
      counsellorName: { type: String, trim: true, default: '' },
      registrationDate: { type: String, trim: true, default: '' },
      formFeeReceived: choice(['', 'Yes', 'No']),
      leadSource: choice(['', 'Social Media', 'Referral', 'Walk-in', 'Advertisement', 'Other']),
      paymentMethod: choice(['', 'Cash', 'Bank Transfer', 'Other']),
      paymentConfirmed: { type: Boolean, default: false },
      receiptRef: { type: String, trim: true, default: '' },
      remarks: { type: String, trim: true, default: '' }
    }
  },
  { timestamps: true }
);

export const Lead = mongoose.models.Lead || mongoose.model('Lead', leadSchema);
export default Lead;
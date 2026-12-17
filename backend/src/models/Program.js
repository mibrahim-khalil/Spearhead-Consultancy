import mongoose from 'mongoose';

const intakeSchema = new mongoose.Schema({
  name: { type: String, required: true }, // e.g., "Fall 2025"
  openDate: { type: Date, default: Date.now },
  deadline: {
    type: Date,
    default: () => new Date(Date.now() + 180 * 24 * 60 * 60 * 1000), // Default 6 months from now
  },
  status: { type: String, enum: ['upcoming', 'open', 'closed'], default: 'open' },
});

const programSchema = new mongoose.Schema(
  {
    universityId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'University',
      required: [true, 'University reference is required'],
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    // Alias for frontend compatibility
    title: {
      type: String,
      trim: true,
    },
    degree: {
      type: String,
      enum: ['BS', 'MS', 'PhD', 'Bachelor', 'Master', 'Associate'],
      default: 'Bachelor',
    },
    degreeLevel: {
      type: String,
      enum: ['BS', 'MS', 'PhD', 'Bachelor', 'Master', 'Associate'],
      default: 'Bachelor',
    },
    discipline: {
      type: String,
      required: true,
      default: 'Engineering',
    },
    language: {
      type: String,
      enum: ['English', 'Turkish', 'Bilingual (English/Turkish)'],
      default: 'English',
    },
    tuitionFee: {
      type: Number,
      required: true,
      default: 4500,
    },
    tuitionFeeUSD: {
      type: Number,
      default: 4500,
    },
    currency: {
      type: String,
      default: 'USD',
    },
    durationYears: {
      type: Number,
      default: 4,
    },
    prepYearRequired: {
      type: Boolean,
      default: false,
    },
    description: {
      type: String,
      default: '',
    },
    intakes: [intakeSchema],
    intakeSemesters: {
      type: [String],
      default: ['Fall', 'Spring'],
    },
    scholarshipAvailable: {
      type: Boolean,
      default: false,
    },
    scholarshipDetails: {
      type: String,
      default: '',
    },
    requirements: {
      minGpa: { type: Number, default: 2.5 },
      englishRequirement: { type: String, default: 'TOEFL 79 or IELTS 6.5 or University Exam' },
    },
    requiredDocumentsList: {
      type: [String],
      default: ['Passport', 'High School Diploma', 'Transcript', 'Language Certificate'],
    },

    isPublished: {
      type: Boolean,
      default: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    lastVerifiedDate: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// Pre-save hook to ensure aliases match automatically
programSchema.pre('save', function () {
  if (this.name && !this.title) this.title = this.name;
  if (this.title && !this.name) this.name = this.title;
  if (this.tuitionFee && !this.tuitionFeeUSD) this.tuitionFeeUSD = this.tuitionFee;
  if (this.tuitionFeeUSD && !this.tuitionFee) this.tuitionFee = this.tuitionFeeUSD;
  if (this.degree && !this.degreeLevel) this.degreeLevel = this.degree;
  if (this.degreeLevel && !this.degree) this.degree = this.degreeLevel;
});

export const Program = mongoose.models.Program || mongoose.model('Program', programSchema);
export default Program;
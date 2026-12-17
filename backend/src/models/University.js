import mongoose from 'mongoose';

const universitySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'University name is required'],
      unique: true,
      trim: true,
    },
    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true,
      default: 'Istanbul',
    },
    country: {
      type: String,
      default: 'Turkey',
      trim: true,
    },
    type: {
      type: String,
      enum: ['Public', 'Foundation', 'Private'],
      default: 'Foundation',
    },
    ranking: {
      type: Number,
      default: 1,
    },
    logoUrl: {
      type: String,
      default: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=300&auto=format&fit=crop',
    },
    logo: {
      type: String,
      default: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=300&auto=format&fit=crop',
    },
    websiteUrl: {
      type: String,
      default: '',
    },
    website: {
      type: String,
      default: '',
    },
    description: {
      type: String,
      default: '',
    },
    accreditation: {
      type: [String],
      default: ['YÖK', 'MÜDEK'],
    },

    // Internal Spearhead Fields (UR-MG-01)
    agreementStatus: {
      type: String,
      enum: ['Active', 'Pending', 'Expired'],
      default: 'Active',
    },
    commissionTerms: {
      type: String,
      default: '15% per enrolled student',
    },
    submissionChannel: {
      type: String,
      enum: ['Portal', 'Email', 'Direct'],
      default: 'Email',
    },
    admissionContactEmail: {
      type: String,
      default: '',
    },

    // Zoho & Publishing flags
    zohoAccountId: {
      type: String,
      default: null,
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

export const University = mongoose.models.University || mongoose.model('University', universitySchema);
export default University;
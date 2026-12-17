import mongoose from 'mongoose';

const auditLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  userEmail: { type: String, required: true },
  action: { type: String, required: true }, // e.g., 'STAGE_CHANGE', 'DOCUMENT_VERIFIED'
  targetEntity: { type: String, required: true }, // e.g., 'Application', 'Program'
  targetEntityId: { type: String, required: true },
  details: { type: mongoose.Schema.Types.Mixed, default: {} }
}, { timestamps: true });

export const AuditLog = mongoose.model('AuditLog', auditLogSchema);
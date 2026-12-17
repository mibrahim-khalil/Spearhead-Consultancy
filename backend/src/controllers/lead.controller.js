// Exact file location: backend/src/controllers/lead.controller.js

import { Lead } from '../models/Lead.js';
import { createZohoLead } from '../services/zoho/zohoLead.service.js';

const EMAIL_RE = /^\S+@\S+\.\S+$/;
const DATE_RE = /^\d{2}\/\d{2}\/\d{4}$/;

const STUDY_LEVELS = ["Bachelor's", "Master's", 'PhD'];
const GENDERS = ['Male', 'Female', 'Other'];
const INTAKES = ['Spring', 'Fall', 'Flexible'];
const LANGUAGES = ['English', 'Turkish', 'Either'];
const YES_NO = ['Yes', 'No'];
const STATUS_OPTIONS = ['Yes', 'No', 'In Process'];
const DOC_KEYS = [
  'passport',
  'matric',
  'intermediate',
  'bachelorsTranscript',
  'mastersTranscript',
  'educationalAttested',
  'ibcc',
  'mofa',
  'translated',
  'languageCertificate'
];
const LEAD_SOURCES = ['Social Media', 'Referral', 'Walk-in', 'Advertisement', 'Other'];
const PAYMENT_METHODS = ['Cash', 'Bank Transfer', 'Other'];
const LEAD_STATUSES = ['New', 'Contacted', 'Qualified', 'Converted', 'Closed'];

const clean = (value, max = 300) =>
  value === undefined || value === null ? '' : String(value).trim().slice(0, max);

const oneOf = (value, allowed) => (allowed.includes(value) ? value : '');

const isTrue = (value) =>
  value === true || value === 'true' || value === 'on' || value === 1 || value === '1';

const generateReferenceNo = () => {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const rand = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `SPH-${yy}${mm}-${rand}`;
};

/**
 * Validates and normalises the client's Student Initial Enrollment Form.
 * Section E (internal counsellor fields) is never accepted from students.
 */
const buildEnrollmentData = (body) => {
  const errors = [];

  const fullName = clean(body.fullName || body.name, 120);
  const email = clean(body.email, 150).toLowerCase();
  const contactNumber = clean(body.contactNumber || body.phone, 40);
  const dateOfBirth = clean(body.dateOfBirth, 10);
  const passportExpiryDate = clean(body.passportExpiryDate, 10);
  const studyLevels = (Array.isArray(body.studyLevels) ? body.studyLevels : []).filter((level) =>
    STUDY_LEVELS.includes(level)
  );
  const intendedFieldOfStudy = clean(body.intendedFieldOfStudy, 150);
  const signatureName = clean(body.signatureName, 120);
  const declared = isTrue(body.declarationAccepted);

  if (!fullName) errors.push('Full name is required.');
  if (!email || !EMAIL_RE.test(email)) errors.push('A valid email address is required.');
  if (!contactNumber) errors.push('Contact number is required.');
  if (!DATE_RE.test(dateOfBirth)) errors.push('Date of birth must be in DD/MM/YYYY format.');
  if (passportExpiryDate && !DATE_RE.test(passportExpiryDate)) {
    errors.push('Passport expiry date must be in DD/MM/YYYY format.');
  }
  if (!studyLevels.length) errors.push('Select at least one study level.');
  if (!intendedFieldOfStudy) errors.push('Intended field of study is required.');
  if (!declared) errors.push('You must accept the declaration to submit.');
  if (!signatureName) errors.push('Please type your full name as signature.');

  if (errors.length) return { errors };

  const documentReadiness = {};
  DOC_KEYS.forEach((key) => {
    documentReadiness[key] = oneOf(body.documentReadiness?.[key], STATUS_OPTIONS);
  });

  return {
    data: {
      formType: 'enrollment',
      name: fullName,
      fullName,
      email,
      phone: contactNumber,
      countryOfInterest: ['Turkey'],
      intendedDegree: studyLevels[0],
      preferredDiscipline: intendedFieldOfStudy,
      message: '',
      source: 'Website Enrollment Form',

      fatherName: clean(body.fatherName, 120),
      cnic: clean(body.cnic, 30),
      dateOfBirth,
      gender: oneOf(body.gender, GENDERS),
      whatsappNumber: clean(body.whatsappNumber, 40),
      currentCity: clean(body.currentCity, 120),

      lastQualification: clean(body.lastQualification, 120),
      lastDegreeProgram: clean(body.lastDegreeProgram, 150),
      passingYear: clean(body.passingYear, 10),
      institution: clean(body.institution, 150),
      obtainedMarks: clean(body.obtainedMarks, 20),
      totalMarks: clean(body.totalMarks, 20),
      studyLevels: [...new Set(studyLevels)],
      intendedFieldOfStudy,
      preferredUniversity: clean(body.preferredUniversity, 150),

      documentReadiness,
      passportExpiryDate,
      languageTestScore: clean(body.languageTestScore, 80),

      preferredIntake: oneOf(body.preferredIntake, INTAKES),
      preferredStudyLocation: clean(body.preferredStudyLocation, 150),
      scholarshipRequired: oneOf(body.scholarshipRequired, YES_NO),
      preferredStudyLanguage: oneOf(body.preferredStudyLanguage, LANGUAGES),
      estimatedBudgetPKR: clean(body.estimatedBudgetPKR, 30),

      declarationAccepted: true,
      signatureName,
      declarationAcceptedAt: new Date()
    }
  };
};

const normalizeCountry = (value) => {
  const list = (Array.isArray(value) ? value : [value])
    .map((item) => clean(item, 60))
    .filter(Boolean);
  return list.length ? list : ['Turkey'];
};

const buildConsultationData = (body) => {
  const leadName = clean(body.name || body.fullName, 120);
  const email = clean(body.email, 150).toLowerCase();

  if (!leadName || !email) {
    return { errors: ['Name and email are required fields.'] };
  }

  return {
    data: {
      formType: 'consultation',
      name: leadName,
      fullName: leadName,
      email,
      phone: clean(body.phone, 40),
      countryOfInterest: normalizeCountry(body.countryOfInterest),
      intendedDegree: clean(body.intendedDegree, 30) || "Bachelor's",
      preferredDiscipline: clean(body.preferredDiscipline, 150),
      message: clean(body.message, 2000),
      source: clean(body.source, 100) || 'Website Free Consultation Modal'
    }
  };
};

const buildEnrollmentSummary = (d, referenceNo) =>
  [
    `Enrollment Ref: ${referenceNo}`,
    `Father: ${d.fatherName || '-'}`,
    `CNIC/B-Form: ${d.cnic || '-'}`,
    `DOB: ${d.dateOfBirth || '-'}`,
    `Gender: ${d.gender || '-'}`,
    `WhatsApp: ${d.whatsappNumber || '-'}`,
    `City: ${d.currentCity || '-'}`,
    `Last qualification: ${d.lastQualification || '-'} (${d.passingYear || '-'})`,
    `Levels: ${d.studyLevels.join(', ')}`,
    `Field: ${d.intendedFieldOfStudy || '-'}`,
    `Preferred university: ${d.preferredUniversity || '-'}`,
    `Intake: ${d.preferredIntake || '-'}, Language: ${d.preferredStudyLanguage || '-'}`,
    `Scholarship required: ${d.scholarshipRequired || '-'}`,
    `Budget (PKR): ${d.estimatedBudgetPKR || '-'}`
  ].join(' | ');

/**
 * Pushes the lead to Zoho. A Zoho failure is logged but never blocks the save.
 */
const syncToZoho = async (data, referenceNo) => {
  const parts = data.name.split(/\s+/);
  const firstName = parts.length > 1 ? parts.slice(0, -1).join(' ') : '';
  const lastName = parts.length > 1 ? parts.slice(-1).join(' ') : parts[0];

  const zohoMessage =
    data.formType === 'enrollment' ? buildEnrollmentSummary(data, referenceNo) : data.message;

  try {
    const result = await createZohoLead({
      firstName,
      lastName,
      email: data.email,
      phone: data.phone,
      countryOfInterest: data.countryOfInterest.join(', '),
      intendedDegree: data.intendedDegree,
      preferredDiscipline: data.preferredDiscipline,
      message: zohoMessage
    });
    return result?.zohoLeadId || null;
  } catch (crmErr) {
    console.error('[Zoho Lead Sync Warning]:', crmErr.response?.data || crmErr.message);
    return null;
  }
};

/**
 * Shared Section E builder, used by the internal-details and full-edit endpoints.
 */
const buildInternalData = (body = {}) => {
  const internal = {
    counsellorName: clean(body.counsellorName, 120),
    registrationDate: clean(body.registrationDate, 10),
    formFeeReceived: oneOf(body.formFeeReceived, YES_NO),
    leadSource: oneOf(body.leadSource, LEAD_SOURCES),
    paymentMethod: oneOf(body.paymentMethod, PAYMENT_METHODS),
    paymentConfirmed: isTrue(body.paymentConfirmed),
    receiptRef: clean(body.receiptRef, 80),
    remarks: clean(body.remarks, 2000)
  };

  if (internal.registrationDate && !DATE_RE.test(internal.registrationDate)) {
    return { error: 'Registration date must be in DD/MM/YYYY format.' };
  }

  return { internal };
};

/**
 * Public: create a lead from the enrollment form or the consultation modal.
 */
export const createLead = async (req, res) => {
  try {
    const body = req.body || {};
    const isEnrollment = body.formType === 'enrollment';

    const result = isEnrollment ? buildEnrollmentData(body) : buildConsultationData(body);
    if (result.errors) {
      return res.status(400).json({
        success: false,
        message: result.errors[0],
        errors: result.errors
      });
    }

    const data = result.data;
    const referenceNo = generateReferenceNo();
    const zohoLeadId = await syncToZoho(data, referenceNo);

    await Lead.create({
      ...data,
      referenceNo,
      zohoLeadId,
      status: 'New'
    });

    // Public response returns only the reference. Personal data stays server-side.
    res.status(201).json({
      success: true,
      message: isEnrollment
        ? 'Enrollment form submitted successfully'
        : 'Consultation inquiry submitted successfully',
      referenceNo,
      zohoLeadId
    });
  } catch (error) {
    const status = error.name === 'ValidationError' ? 400 : 500;
    res.status(status).json({
      success: false,
      message: error.message || 'Internal server error while creating lead'
    });
  }
};

/**
 * Staff: list all leads (full records, including enrollment details).
 */
export const getLeads = async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      count: leads.length,
      leads
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Internal server error while fetching leads'
    });
  }
};

/**
 * Staff: edit a lead.
 * - Enrollment forms: Sections A to D are re-validated and saved. The declaration
 *   and submission time are never changed.
 * - Any lead: Section E (internal details) and status can be saved.
 */
export const updateLead = async (req, res) => {
  try {
    const { id } = req.params;
    const body = req.body || {};

    const existing = await Lead.findById(id);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Lead not found' });
    }

    const $set = {};

    if (existing.formType === 'enrollment') {
      const merged = {
        ...existing.toObject(),
        ...body,
        name: '',
        declarationAccepted: existing.declarationAccepted,
        signatureName: existing.signatureName
      };

      const result = buildEnrollmentData(merged);
      if (result.errors) {
        return res.status(400).json({
          success: false,
          message: result.errors[0],
          errors: result.errors
        });
      }

      // Declaration and submission metadata are kept as originally submitted.
      const {
        formType,
        source,
        declarationAccepted,
        declarationAcceptedAt,
        signatureName,
        ...editable
      } = result.data;

      Object.assign($set, editable);
    }

    if (body.internal && typeof body.internal === 'object') {
      const { internal, error } = buildInternalData(body.internal);
      if (error) {
        return res.status(400).json({ success: false, message: error });
      }
      Object.entries(internal).forEach(([key, value]) => {
        $set[`internal.${key}`] = value;
      });
    }

    const status = oneOf(body.status, LEAD_STATUSES);
    if (status) $set.status = status;

    const lead = await Lead.findByIdAndUpdate(
      id,
      { $set },
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      message: 'Lead details saved',
      lead
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ success: false, message: 'Invalid lead id' });
    }
    if (error.name === 'ValidationError') {
      return res.status(400).json({ success: false, message: error.message });
    }
    res.status(500).json({
      success: false,
      message: error.message || 'Internal server error while updating lead'
    });
  }
};

/**
 * Staff: save Section E (internal counsellor details) and optionally the lead status.
 */
export const updateLeadInternal = async (req, res) => {
  try {
    const { id } = req.params;
    const body = req.body || {};

    const { internal, error } = buildInternalData(body);
    if (error) {
      return res.status(400).json({ success: false, message: error });
    }

    const $set = {};
    Object.entries(internal).forEach(([key, value]) => {
      $set[`internal.${key}`] = value;
    });

    const status = oneOf(body.status, LEAD_STATUSES);
    if (status) $set.status = status;

    const lead = await Lead.findByIdAndUpdate(
      id,
      { $set },
      { new: true, runValidators: true }
    );

    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found' });
    }

    res.json({
      success: true,
      message: 'Internal details saved',
      lead
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ success: false, message: 'Invalid lead id' });
    }
    res.status(500).json({
      success: false,
      message: error.message || 'Internal server error while saving internal details'
    });
  }
};

export const submitInquiry = createLead;
export const listLeads = getLeads;
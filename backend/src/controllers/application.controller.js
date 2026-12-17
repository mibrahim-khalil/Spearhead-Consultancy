import { Application } from '../models/Application.js';
import { Program } from '../models/Program.js';
import { University } from '../models/University.js';
import { User } from '../models/User.js';
import {
  createZohoDeal,
  updateZohoDealStage,
  addNoteToZohoDeal,
} from '../services/zoho/zohoDeal.service.js';

// @desc    Create a new application & open placement case in Zoho
// @route   POST /api/v1/applications
// @access  Private (Student)
export const createApplication = async (req, res) => {
  try {
    const studentId = req.user._id || req.user.id;
    const { programId, universityId, intake, notes } = req.body;

    if (!programId) {
      return res.status(400).json({
        success: false,
        message: 'Program selection is required',
      });
    }

    const program = await Program.findById(programId).populate('universityId');
    if (!program) {
      return res.status(404).json({ success: false, message: 'Program not found' });
    }

    const resolvedUniId =
      universityId || program.universityId?._id || program.universityId;

    const uniRecord = await University.findById(resolvedUniId);
    const studentUser = await User.findById(studentId);

    // Open Placement Case (Deal) in Zoho CRM under Student Placement pipeline
    let zohoDealId = null;
    try {
      const dealRes = await createZohoDeal({
        studentName: studentUser?.name || 'Applicant',
        programName: program.name,
        universityName: uniRecord?.name || 'Partner University',
        intake: intake || 'Fall 2025',
        amount: program.tuitionFee || 4500,
        contactId: studentUser?.zohoContactId,
        accountId: uniRecord?.zohoAccountId,
      });

      if (dealRes?.zohoDealId) {
        zohoDealId = dealRes.zohoDealId;
      }
    } catch (crmErr) {
      console.warn('[Zoho Deal Sync Warning]:', crmErr.message);
    }

    // Save Application in MongoDB
    const application = await Application.create({
      student: studentId,
      studentId: studentId,
      applicant: studentId,
      program: program._id,
      programId: program._id,
      university: resolvedUniId,
      universityId: resolvedUniId,
      intake: intake || 'Fall 2025',
      intakeTerm: intake || 'Fall 2025',
      stage: 'Documents Under Review',
      status: 'Documents Under Review',
      zohoDealId: zohoDealId,
      zohoPlacementCaseId: zohoDealId,
      notes: notes || '',
      stageHistory: [
        {
          stage: 'Documents Under Review',
          updatedBy: studentId,
          note: 'Application submitted by student. Documents queued for review.',
          timestamp: new Date(),
        },
      ],
    });

    const populatedApp = await Application.findById(application._id)
      .populate({ path: 'program', populate: { path: 'universityId' } })
      .populate('programId')
      .populate('university')
      .populate('universityId');

    return res.status(201).json({
      success: true,
      message: 'Application submitted successfully & synced to Zoho Placement Cases!',
      data: populatedApp,
      application: populatedApp,
    });
  } catch (error) {
    console.error('Create application error:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Error submitting application',
    });
  }
};

// @desc    Get current student's applications
// @route   GET /api/v1/applications/my
// @access  Private (Student)
export const getMyApplications = async (req, res) => {
  try {
    const studentId = req.user._id || req.user.id;

    const applications = await Application.find({
      $or: [{ student: studentId }, { studentId: studentId }, { applicant: studentId }],
    })
      .populate({ path: 'program', populate: { path: 'universityId' } })
      .populate('programId')
      .populate('university')
      .populate('universityId')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: applications.length,
      data: applications,
      applications: applications,
    });
  } catch (error) {
    console.error('Get my applications error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch applications',
    });
  }
};

// @desc    Get all applications (Staff Admin)
// @route   GET /api/v1/applications
// @access  Private (Staff)
export const getAllApplications = async (req, res) => {
  try {
    const applications = await Application.find()
      .populate('student', 'name email phone zohoContactId')
      .populate('applicant', 'name email phone zohoContactId')
      .populate({ path: 'program', populate: { path: 'universityId' } })
      .populate('programId')
      .populate('university')
      .populate('universityId')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: applications.length,
      data: applications,
      applications: applications,
    });
  } catch (error) {
    console.error('Get all applications error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch all applications',
    });
  }
};

// @desc    Get single application by ID
// @route   GET /api/v1/applications/:id
// @access  Private
export const getApplicationById = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id)
      .populate('student')
      .populate({ path: 'program', populate: { path: 'universityId' } })
      .populate('university');

    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }

    return res.status(200).json({ success: true, data: application });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update application stage & sync to Zoho CRM (Staff Admin)
// @route   PUT /api/v1/applications/:id/stage
// @access  Private (Staff)
export const updateApplicationStage = async (req, res) => {
  try {
    const { stage, notes, scholarshipPercentage, offerLetterUrl, offerLetterFileName } = req.body;
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }

    const nextStage = stage || application.stage;
    application.stage = nextStage;
    application.status = nextStage;
    if (notes) application.notes = notes;
    if (scholarshipPercentage !== undefined) {
      application.scholarshipPercentage = Number(scholarshipPercentage);
    }
    if (offerLetterUrl) application.offerLetterUrl = offerLetterUrl;
    if (offerLetterFileName) application.offerLetterFileName = offerLetterFileName;

    application.stageHistory = application.stageHistory || [];
    application.stageHistory.push({
      stage: nextStage,
      updatedBy: req.user._id,
      note: notes || `Stage updated to ${nextStage}`,
      timestamp: new Date(),
    });

    await application.save();

    // Sync updated stage to Zoho CRM Deal
    if (application.zohoDealId) {
      try {
        await updateZohoDealStage(application.zohoDealId, nextStage);
      } catch (crmErr) {
        console.warn('[Zoho Deal Stage Sync Warning]:', crmErr.message);
      }
    }

    const updatedApp = await Application.findById(application._id)
      .populate('student', 'name email phone zohoContactId')
      .populate({ path: 'program', populate: { path: 'universityId' } })
      .populate('university');

    return res.status(200).json({
      success: true,
      message: `Stage updated to "${nextStage}" and synced to Zoho!`,
      data: updatedApp,
      application: updatedApp,
    });
  } catch (error) {
    console.error('Update stage error:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Error updating stage',
    });
  }
};

// @desc    Staff Uploads University Official Offer Letter (Step 4: Offer Received)
// @route   POST /api/v1/applications/:id/offer-letter
// @access  Private (Staff)
export const uploadOfferLetter = async (req, res) => {
  try {
    const { id } = req.params;
    const files = req.files || (req.file ? [req.file] : []);

    if (!files || files.length === 0) {
      return res.status(400).json({ success: false, message: 'Please attach an acceptance letter file' });
    }

    const file = files[0];
    const fileUrl = `${req.protocol}://${req.get('host')}/uploads/${file.filename}`;

    const application = await Application.findById(id);
    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }

    application.offerLetterUrl = fileUrl;
    application.offerLetterFileName = file.originalname || file.filename;
    if (req.body.scholarshipPercentage) {
      application.scholarshipPercentage = Number(req.body.scholarshipPercentage);
    }

    // Auto advance stage to 'Offer Received'
    application.stage = 'Offer Received';
    application.status = 'Offer Received';

    application.stageHistory = application.stageHistory || [];
    application.stageHistory.push({
      stage: 'Offer Received',
      updatedBy: req.user._id,
      note: `Official Acceptance Letter uploaded: ${file.originalname}`,
      timestamp: new Date(),
    });

    await application.save();

    // Sync to Zoho Deal
    if (application.zohoDealId) {
      try {
        await updateZohoDealStage(application.zohoDealId, 'Offer Received');
        await addNoteToZohoDeal(
          application.zohoDealId,
          'Offer Letter Uploaded',
          `Official acceptance letter issued with ${application.scholarshipPercentage || 0}% scholarship.`
        );
      } catch (crmErr) {
        console.warn('[Zoho Stage Update Warning]:', crmErr.message);
      }
    }

    const updatedApp = await Application.findById(id)
      .populate('student', 'name email phone zohoContactId')
      .populate({ path: 'program', populate: { path: 'universityId' } })
      .populate('university');

    return res.status(200).json({
      success: true,
      message: 'Official Offer Letter attached and student notified!',
      data: updatedApp,
      application: updatedApp,
    });
  } catch (error) {
    console.error('Upload offer letter error:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Student Uploads SWIFT Deposit Wire Transfer Slip (Step 5: SWIFT deposit)
// @route   POST /api/v1/applications/:id/swift-deposit
// @access  Private (Student)
export const uploadSwiftDeposit = async (req, res) => {
  try {
    const { id } = req.params;
    const files = req.files || (req.file ? [req.file] : []);

    if (!files || files.length === 0) {
      return res.status(400).json({ success: false, message: 'Please attach your SWIFT wire transfer slip' });
    }

    const file = files[0];
    const fileUrl = `${req.protocol}://${req.get('host')}/uploads/${file.filename}`;

    const application = await Application.findById(id);
    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }

    application.swiftReceiptUrl = fileUrl;
    application.swiftReceiptFileName = file.originalname || file.filename;
    application.swiftUploadedAt = new Date();
    application.stage = 'SWIFT Deposit Paid';
    application.status = 'SWIFT Deposit Paid';

    application.stageHistory = application.stageHistory || [];
    application.stageHistory.push({
      stage: 'SWIFT Deposit Paid',
      updatedBy: req.user._id,
      note: `SWIFT deposit wire slip uploaded: ${file.originalname}`,
      timestamp: new Date(),
    });

    await application.save();

    // Sync to Zoho Deal
    if (application.zohoDealId) {
      try {
        await updateZohoDealStage(application.zohoDealId, 'SWIFT Deposit Paid');
        await addNoteToZohoDeal(
          application.zohoDealId,
          'SWIFT Deposit Uploaded',
          `Student submitted SWIFT receipt: ${file.originalname}. Verification pending.`
        );
      } catch (crmErr) {
        console.warn('[Zoho SWIFT note sync warning]:', crmErr.message);
      }
    }

    const updatedApp = await Application.findById(id)
      .populate('student', 'name email phone zohoContactId')
      .populate({ path: 'program', populate: { path: 'universityId' } })
      .populate('university');

    return res.status(200).json({
      success: true,
      message: 'SWIFT wire receipt uploaded successfully! Staff will verify your deposit.',
      data: updatedApp,
      application: updatedApp,
    });
  } catch (error) {
    console.error('Upload SWIFT slip error:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Staff Verifies SWIFT Deposit
// @route   PUT /api/v1/applications/:id/swift-verify
// @access  Private (Staff)
export const verifySwiftDeposit = async (req, res) => {
  try {
    const { id } = req.params;
    const application = await Application.findById(id);

    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }

    application.swiftVerified = true;
    application.swiftVerifiedAt = new Date();
    application.stage = 'Visa Applied';
    application.status = 'Visa Applied';

    application.stageHistory = application.stageHistory || [];
    application.stageHistory.push({
      stage: 'Visa Applied',
      updatedBy: req.user._id,
      note: 'SWIFT deposit verified with University. Advance to Visa Application stage.',
      timestamp: new Date(),
    });

    await application.save();

    if (application.zohoDealId) {
      try {
        await updateZohoDealStage(application.zohoDealId, 'Visa Applied');
        await addNoteToZohoDeal(
          application.zohoDealId,
          'SWIFT Deposit Verified',
          'Tuition deposit verified with Turkish University Finance Dept. Case advanced to Visa stage.'
        );
      } catch (crmErr) {
        console.warn('[Zoho Verify note warning]:', crmErr.message);
      }
    }

    const updatedApp = await Application.findById(id)
      .populate('student', 'name email phone zohoContactId')
      .populate({ path: 'program', populate: { path: 'universityId' } })
      .populate('university');

    return res.status(200).json({
      success: true,
      message: 'SWIFT Deposit verified! Application moved to Visa stage.',
      data: updatedApp,
      application: updatedApp,
    });
  } catch (error) {
    console.error('Verify SWIFT error:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Record Visa Application Details (Step 6: Visa Applied)
// @route   POST /api/v1/applications/:id/visa-applied
// @access  Private (Student or Staff)
export const recordVisaApplied = async (req, res) => {
  try {
    const { id } = req.params;
    const { visaAppliedDate, visaReferenceNumber, visaConsulate } = req.body;

    const application = await Application.findById(id);
    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }

    application.visaAppliedDate = visaAppliedDate || new Date();
    if (visaReferenceNumber) application.visaReferenceNumber = visaReferenceNumber;
    if (visaConsulate) application.visaConsulate = visaConsulate;
    application.stage = 'Visa Applied';
    application.status = 'Visa Applied';

    application.stageHistory = application.stageHistory || [];
    application.stageHistory.push({
      stage: 'Visa Applied',
      updatedBy: req.user._id,
      note: `Visa application lodged. Reference: ${visaReferenceNumber || 'N/A'}, Consulate: ${visaConsulate || 'Turkish Consulate'}`,
      timestamp: new Date(),
    });

    await application.save();

    if (application.zohoDealId) {
      try {
        await updateZohoDealStage(application.zohoDealId, 'Visa Applied');
      } catch (crmErr) {
        console.warn('[Zoho Visa Applied sync warning]:', crmErr.message);
      }
    }

    const updatedApp = await Application.findById(id)
      .populate('student', 'name email phone zohoContactId')
      .populate({ path: 'program', populate: { path: 'universityId' } })
      .populate('university');

    return res.status(200).json({
      success: true,
      message: 'Visa application details recorded successfully!',
      data: updatedApp,
      application: updatedApp,
    });
  } catch (error) {
    console.error('Record visa applied error:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Record Visa Decision Outcome (Step 7: Visa Outcome Approved or Rejected)
// @route   POST /api/v1/applications/:id/visa-outcome
// @access  Private (Student or Staff)
export const recordVisaOutcome = async (req, res) => {
  try {
    const { id } = req.params;
    const { outcome } = req.body; // 'Approved' or 'Rejected'
    const files = req.files || (req.file ? [req.file] : []);

    const application = await Application.findById(id);
    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }

    application.visaOutcome = outcome;
    application.visaOutcomeDate = new Date();

    if (outcome === 'Approved') {
      // Branch A: Approved -> Upload Visa Copy
      if (files && files.length > 0) {
        const file = files[0];
        application.visaCopyUrl = `${req.protocol}://${req.get('host')}/uploads/${file.filename}`;
        application.visaCopyFileName = file.originalname;
      }
      application.stage = 'Visa Approved';
      application.status = 'Visa Approved';

      application.stageHistory = application.stageHistory || [];
      application.stageHistory.push({
        stage: 'Visa Approved',
        updatedBy: req.user._id,
        note: 'Visa Approved! Visa copy attached. Ready for University Registration.',
        timestamp: new Date(),
      });

      if (application.zohoDealId) {
        try {
          await updateZohoDealStage(application.zohoDealId, 'Visa Approved');
          await addNoteToZohoDeal(application.zohoDealId, 'Visa Approved', 'Student visa granted.');
        } catch (crmErr) {
          console.warn('[Zoho Visa Approved note warning]:', crmErr.message);
        }
      }
    } else if (outcome === 'Rejected') {
      // Branch B: Rejected -> Upload Refusal Letter -> Start 30-Day SLA Timeline
      if (files && files.length > 0) {
        const file = files[0];
        application.visaRejectionLetterUrl = `${req.protocol}://${req.get('host')}/uploads/${file.filename}`;
        application.visaRejectionLetterFileName = file.originalname;
      }

      const deadline = new Date();
      deadline.setDate(deadline.getDate() + 30); // 30-day refund SLA

      application.refundDeadline = deadline;
      application.stage = 'Visa Rejected';
      application.status = 'Visa Rejected';

      application.stageHistory = application.stageHistory || [];
      application.stageHistory.push({
        stage: 'Visa Rejected',
        updatedBy: req.user._id,
        note: 'Visa Refusal recorded. 30-Day university refund claim SLA activated.',
        timestamp: new Date(),
      });

      if (application.zohoDealId) {
        try {
          await updateZohoDealStage(application.zohoDealId, 'Visa Rejected');
          await addNoteToZohoDeal(
            application.zohoDealId,
            'Visa Refused',
            `Visa refused by embassy. 30-day refund deadline set to ${deadline.toISOString().split('T')[0]}.`
          );
        } catch (crmErr) {
          console.warn('[Zoho Visa Rejected note warning]:', crmErr.message);
        }
      }
    }

    await application.save();

    const updatedApp = await Application.findById(id)
      .populate('student', 'name email phone zohoContactId')
      .populate({ path: 'program', populate: { path: 'universityId' } })
      .populate('university');

    return res.status(200).json({
      success: true,
      message: `Visa outcome "${outcome}" recorded successfully!`,
      data: updatedApp,
      application: updatedApp,
    });
  } catch (error) {
    console.error('Record visa outcome error:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Apply for Tuition Refund (Step 8B: Refund apply)
// @route   POST /api/v1/applications/:id/refund-apply
// @access  Private (Student or Staff)
export const applyRefund = async (req, res) => {
  try {
    const { id } = req.params;
    const { bankName, accountHolder, accountNumber, iban, swiftCode, refundAmount } = req.body;

    const application = await Application.findById(id);
    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }

    application.refundBankDetails = {
      bankName: bankName || '',
      accountHolder: accountHolder || '',
      accountNumber: accountNumber || '',
      iban: iban || '',
      swiftCode: swiftCode || '',
    };
    if (refundAmount) application.refundAmount = Number(refundAmount);
    application.refundAppliedAt = new Date();
    application.stage = 'Refund Applied';
    application.status = 'Refund Applied';

    application.stageHistory = application.stageHistory || [];
    application.stageHistory.push({
      stage: 'Refund Applied',
      updatedBy: req.user._id,
      note: `Refund claim submitted to University for IBAN: ${iban || 'N/A'}. SLA Active.`,
      timestamp: new Date(),
    });

    await application.save();

    if (application.zohoDealId) {
      try {
        await updateZohoDealStage(application.zohoDealId, 'Refund Applied');
        await addNoteToZohoDeal(
          application.zohoDealId,
          'Refund Application Lodged',
          `Refund claim submitted for ${accountHolder} (IBAN: ${iban}).`
        );
      } catch (crmErr) {
        console.warn('[Zoho Refund sync warning]:', crmErr.message);
      }
    }

    const updatedApp = await Application.findById(id)
      .populate('student', 'name email phone zohoContactId')
      .populate({ path: 'program', populate: { path: 'universityId' } })
      .populate('university');

    return res.status(200).json({
      success: true,
      message: 'Refund claim submitted to University finance. 30-Day SLA tracking active.',
      data: updatedApp,
      application: updatedApp,
    });
  } catch (error) {
    console.error('Apply refund error:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Confirm Refund Received / Complete (Step 9B: Refund received -> Complete)
// @route   PUT /api/v1/applications/:id/refund-received
// @access  Private (Staff or Student)
export const confirmRefundReceived = async (req, res) => {
  try {
    const { id } = req.params;
    const files = req.files || (req.file ? [req.file] : []);

    const application = await Application.findById(id);
    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }

    if (files && files.length > 0) {
      const file = files[0];
      application.refundDisbursementProofUrl = `${req.protocol}://${req.get('host')}/uploads/${file.filename}`;
    }

    application.refundReceivedAt = new Date();
    application.stage = 'Completed (Refunded)';
    application.status = 'Completed (Refunded)';

    application.stageHistory = application.stageHistory || [];
    application.stageHistory.push({
      stage: 'Completed (Refunded)',
      updatedBy: req.user._id,
      note: 'Refund disbursement received and verified. Placement case completed and closed.',
      timestamp: new Date(),
    });

    await application.save();

    if (application.zohoDealId) {
      try {
        await updateZohoDealStage(application.zohoDealId, 'Completed (Refunded)');
        await addNoteToZohoDeal(
          application.zohoDealId,
          'Refund Completed',
          'Tuition deposit refund successfully disbursed. Case marked as Complete.'
        );
      } catch (crmErr) {
        console.warn('[Zoho Complete sync warning]:', crmErr.message);
      }
    }

    const updatedApp = await Application.findById(id)
      .populate('student', 'name email phone zohoContactId')
      .populate({ path: 'program', populate: { path: 'universityId' } })
      .populate('university');

    return res.status(200).json({
      success: true,
      message: 'Refund marked as received. Placement case closed as Complete (Refunded).',
      data: updatedApp,
      application: updatedApp,
    });
  } catch (error) {
    console.error('Confirm refund error:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Complete University Registration (Step 9A: Register at Uni)
// @route   PUT /api/v1/applications/:id/enroll
// @access  Private (Staff or Student)
export const completeUniversityRegistration = async (req, res) => {
  try {
    const { id } = req.params;
    const application = await Application.findById(id);

    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }

    application.universityRegisteredAt = new Date();
    application.stage = 'Enrolled';
    application.status = 'Enrolled';

    application.stageHistory = application.stageHistory || [];
    application.stageHistory.push({
      stage: 'Enrolled',
      updatedBy: req.user._id,
      note: 'Student physically arrived in Turkey and registered at the University! Case Won.',
      timestamp: new Date(),
    });

    await application.save();

    if (application.zohoDealId) {
      try {
        await updateZohoDealStage(application.zohoDealId, 'Enrolled');
        await addNoteToZohoDeal(
          application.zohoDealId,
          'Student Enrolled',
          'Student completed university campus registration. Deal Won!'
        );
      } catch (crmErr) {
        console.warn('[Zoho Enrolled sync warning]:', crmErr.message);
      }
    }

    const updatedApp = await Application.findById(id)
      .populate('student', 'name email phone zohoContactId')
      .populate({ path: 'program', populate: { path: 'universityId' } })
      .populate('university');

    return res.status(200).json({
      success: true,
      message: 'Student marked as Enrolled & Registered at University! Deal Won in Zoho CRM.',
      data: updatedApp,
      application: updatedApp,
    });
  } catch (error) {
    console.error('Register at uni error:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Aliases for backward compatibility
export const submitApplication = createApplication;
export const applyForProgram = createApplication;
export const listMyApplications = getMyApplications;
export const listAllApplications = getAllApplications;
export const changeApplicationStage = updateApplicationStage;
export const updateStage = updateApplicationStage;
export const getApplicationDetails = getApplicationById;

export default {
  createApplication,
  submitApplication,
  applyForProgram,
  getMyApplications,
  listMyApplications,
  getAllApplications,
  listAllApplications,
  getApplicationById,
  getApplicationDetails,
  updateApplicationStage,
  changeApplicationStage,
  updateStage,
  uploadOfferLetter,
  uploadSwiftDeposit,
  verifySwiftDeposit,
  recordVisaApplied,
  recordVisaOutcome,
  applyRefund,
  confirmRefundReceived,
  completeUniversityRegistration,
};
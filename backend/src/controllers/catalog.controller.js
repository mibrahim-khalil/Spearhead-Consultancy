import { University } from '../models/University.js';
import { Program } from '../models/Program.js';
import { createZohoAccount } from '../services/zoho/zohoAccount.service.js';

/**
 * Get all published universities
 */
export const getUniversities = async (req, res) => {
  try {
    const universities = await University.find({
      $or: [{ isPublished: true }, { isPublished: { $exists: false } }, { isActive: true }],
    }).sort({ name: 1 });

    return res.status(200).json({
      success: true,
      count: universities.length,
      universities,
      data: universities,
    });
  } catch (error) {
    console.error('Get universities error:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Create University & Sync to Zoho Partner Organizations (UR-MG-01)
 */
export const createUniversity = async (req, res) => {
  try {
    const { name, city, country, type, websiteUrl, website, description, ranking, submissionChannel } = req.body;

    if (!name) {
      return res.status(400).json({ success: false, message: 'University name is required' });
    }

    const existing = await University.findOne({ name: new RegExp(`^${name.trim()}$`, 'i') });
    if (existing) {
      return res.status(400).json({ success: false, message: `University "${name}" already exists` });
    }

    // 1. Sync to Zoho CRM Accounts (Partner Organizations)
    let zohoAccountId = null;
    try {
      const zohoRes = await createZohoAccount({
        name: name.trim(),
        city: city || 'Istanbul',
        country: country || 'Turkey',
        type: type || 'Foundation',
        ranking: Number(ranking) || 1,
        description: description || '',
        website: websiteUrl || website || '',
      });
      if (zohoRes?.zohoAccountId || zohoRes?.accountId) {
        zohoAccountId = zohoRes.zohoAccountId || zohoRes.accountId;
      }
    } catch (crmErr) {
      console.warn('[Zoho Account Sync Warning]:', crmErr.message);
    }

    // 2. Save in MongoDB with zohoAccountId attached
    const university = await University.create({
      name: name.trim(),
      city: city || 'Istanbul',
      country: country || 'Turkey',
      type: type || 'Foundation',
      ranking: Number(ranking) || 1,
      websiteUrl: websiteUrl || website || '',
      website: websiteUrl || website || '',
      description: description || '',
      submissionChannel: submissionChannel || 'Email',
      zohoAccountId: zohoAccountId,
      isPublished: true,
      isActive: true,
    });

    return res.status(201).json({
      success: true,
      message: `University "${university.name}" added and synced to Zoho CRM!`,
      university,
      data: university,
      zohoAccountId,
    });
  } catch (error) {
    console.error('Create university error:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Get all programs with comprehensive search & multi-filters (UR-ST-01 to UR-ST-07)
 */
export const getPrograms = async (req, res) => {
  try {
    const { degree, discipline, maxTuition, maxFee, search, city, language, sortBy } = req.query;

    const filter = {
      $or: [{ isPublished: true }, { isPublished: { $exists: false } }, { isActive: true }],
    };

    // Filter by Degree
    if (degree && degree !== 'All') {
      filter.$and = filter.$and || [];
      filter.$and.push({
        $or: [
          { degree: new RegExp(`^${degree}`, 'i') },
          { degreeLevel: new RegExp(`^${degree}`, 'i') },
        ],
      });
    }

    // Filter by Discipline
    if (discipline && discipline !== 'All') {
      filter.discipline = new RegExp(`^${discipline}`, 'i');
    }

    // Filter by Language
    if (language && language !== 'All') {
      filter.language = new RegExp(`^${language}`, 'i');
    }

    // Filter by Maximum Tuition Fee
    const feeLimit = maxTuition || maxFee;
    if (feeLimit && Number(feeLimit) > 0) {
      filter.$and = filter.$and || [];
      filter.$and.push({
        $or: [
          { tuitionFee: { $lte: Number(feeLimit) } },
          { tuitionFeeUSD: { $lte: Number(feeLimit) } },
        ],
      });
    }

    // Keyword Search across title, name, discipline, description
    if (search && search.trim() !== '') {
      filter.$and = filter.$and || [];
      filter.$and.push({
        $or: [
          { name: { $regex: search.trim(), $options: 'i' } },
          { title: { $regex: search.trim(), $options: 'i' } },
          { discipline: { $regex: search.trim(), $options: 'i' } },
          { description: { $regex: search.trim(), $options: 'i' } },
        ],
      });
    }

    // Sorting definition
    let sortOption = { createdAt: -1 };
    if (sortBy === 'tuition-asc') {
      sortOption = { tuitionFee: 1, tuitionFeeUSD: 1 };
    } else if (sortBy === 'tuition-desc') {
      sortOption = { tuitionFee: -1, tuitionFeeUSD: -1 };
    } else if (sortBy === 'duration-asc') {
      sortOption = { durationYears: 1 };
    }

    let programs = await Program.find(filter)
      .populate('universityId')
      .sort(sortOption);

    // Filter by City if specified
    if (city && city !== 'All') {
      programs = programs.filter(
        (p) => p.universityId?.city?.toLowerCase() === city.toLowerCase()
      );
    }

    // Secondary search fallback for University name match
    if (search && search.trim() !== '') {
      const q = search.trim().toLowerCase();
      // If program matched above, it is retained. Also include if uni name matches
      const uniMatchedPrograms = await Program.find({
        $or: [{ isPublished: true }, { isPublished: { $exists: false } }, { isActive: true }],
      })
        .populate('universityId')
        .sort(sortOption);

      const additionalMatches = uniMatchedPrograms.filter(
        (p) => p.universityId?.name?.toLowerCase().includes(q)
      );

      const existingIds = new Set(programs.map((p) => p._id.toString()));
      additionalMatches.forEach((p) => {
        if (!existingIds.has(p._id.toString())) {
          programs.push(p);
        }
      });
    }

    return res.status(200).json({
      success: true,
      count: programs.length,
      programs,
      data: programs,
    });
  } catch (error) {
    console.error('Get programs error:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Create Academic Program (UR-MG-02)
 */
export const createProgram = async (req, res) => {
  try {
    const {
      universityId,
      name,
      title,
      degree,
      degreeLevel,
      discipline,
      language,
      tuitionFee,
      tuitionFeeUSD,
      currency,
      durationYears,
      intakeName,
      intakeDeadline,
      description,
    } = req.body;

    const programTitle = name || title;
    if (!universityId || !programTitle) {
      return res.status(400).json({
        success: false,
        message: 'University and Program Name are required',
      });
    }

    const university = await University.findById(universityId);
    if (!university) {
      return res.status(404).json({ success: false, message: 'Selected University not found' });
    }

    const fee = Number(tuitionFee || tuitionFeeUSD) || 4500;
    const finalDegree = degree || degreeLevel || "Bachelor's";

    const program = await Program.create({
      universityId,
      name: programTitle.trim(),
      title: programTitle.trim(),
      degree: finalDegree,
      degreeLevel: finalDegree,
      discipline: discipline || 'Engineering',
      language: language || 'English',
      tuitionFee: fee,
      tuitionFeeUSD: fee,
      currency: currency || 'USD',
      durationYears: Number(durationYears) || 4,
      description: description || '',
      isPublished: true,
      isActive: true,
      intakes: [
        {
          name: intakeName || 'Fall 2025',
          deadline: intakeDeadline ? new Date(intakeDeadline) : new Date('2025-08-31'),
          status: 'open',
        },
      ],
      intakeSemesters: ['Fall', 'Spring'],
    });

    const populatedProgram = await Program.findById(program._id).populate('universityId');

    return res.status(201).json({
      success: true,
      message: `Program "${program.name}" created successfully!`,
      program: populatedProgram,
      data: populatedProgram,
    });
  } catch (error) {
    console.error('Create program error:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

export default {
  getUniversities,
  createUniversity,
  getPrograms,
  createProgram,
};
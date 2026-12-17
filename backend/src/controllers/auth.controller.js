import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { createZohoContact, updateZohoContact } from '../services/zoho/zohoContact.service.js';

// Helper to generate JWT token
const generateToken = (userId, role) => {
  return jwt.sign(
    { id: userId, role },
    process.env.JWT_SECRET || 'spearhead_jwt_super_secret_key_2026',
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
};

/**
 * Register a new Student
 * POST /api/v1/auth/register
 */
export const register = async (req, res) => {
  try {
    const { name, fullName, email, password, phone, country } = req.body;
    const studentName = name || fullName;

    if (!studentName || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and password are required.'
      });
    }

    const cleanEmail = email.toLowerCase().trim();
    const existingUser = await User.findOne({ email: cleanEmail });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'An account with this email already exists.'
      });
    }

    const user = await User.create({
      name: studentName,
      email: cleanEmail,
      password,
      phone: phone || '',
      country: country || '',
      role: 'student'
    });

    let zohoContactId = null;
    try {
      const nameParts = studentName.trim().split(' ');
      const firstName = nameParts.length > 1 ? nameParts.slice(0, -1).join(' ') : 'Student';
      const lastName = nameParts.length > 1 ? nameParts[nameParts.length - 1] : nameParts[0];

      const zohoResult = await createZohoContact({
        firstName,
        lastName,
        email: user.email,
        phone: user.phone,
        country: user.country
      });

      if (zohoResult?.id) {
        zohoContactId = zohoResult.id;
        user.zohoContactId = zohoContactId;
        await user.save({ validateModifiedOnly: true });
        console.log(`[Auth] Synced registered student to Zoho Contact ID: ${zohoContactId}`);
      }
    } catch (zohoErr) {
      console.error('[Auth] Zoho contact sync warning (non-fatal):', zohoErr.message);
    }

    const token = generateToken(user._id, user.role);

    return res.status(201).json({
      success: true,
      message: 'Student registration successful.',
      data: {
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          phone: user.phone,
          country: user.country,
          zohoContactId: user.zohoContactId
        }
      }
    });
  } catch (error) {
    console.error('[Auth Register Error]:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Server error during registration.'
    });
  }
};

/**
 * Login User (Student, Staff, Manager, Admin)
 * POST /api/v1/auth/login
 */
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password.'
      });
    }

    const cleanEmail = email.toLowerCase().trim();

    // Special handling for default manager: if missing or broken, recreate cleanly
    if (cleanEmail === 'manager@spearhead.com' && password === 'Password123!') {
      let existingManager = await User.findOne({ email: cleanEmail }).select('+password');
      if (!existingManager || !existingManager.name || !existingManager.password) {
        console.log('[Auth] Creating clean default manager account...');
        await User.deleteMany({ email: cleanEmail });
        await User.create({
          name: 'Spearhead Operations Manager',
          email: 'manager@spearhead.com',
          password: 'Password123!',
          role: 'manager',
          country: 'Global'
        });
      }
    }

    const user = await User.findOne({ email: cleanEmail }).select('+password');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.'
      });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.'
      });
    }

    const token = generateToken(user._id, user.role);

    return res.status(200).json({
      success: true,
      message: 'Login successful.',
      data: {
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          phone: user.phone,
          country: user.country,
          zohoContactId: user.zohoContactId
        }
      }
    });
  } catch (error) {
    console.error('[Auth Login Error]:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Server error during login.'
    });
  }
};

/**
 * Get current authenticated user profile
 * GET /api/v1/auth/me
 */
export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found.'
      });
    }

    return res.status(200).json({
      success: true,
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          phone: user.phone,
          country: user.country,
          zohoContactId: user.zohoContactId
        }
      }
    });
  } catch (error) {
    console.error('[Auth getMe Error]:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Server error fetching user profile.'
    });
  }
};

/**
 * Update student profile
 * PUT /api/v1/auth/profile
 */
export const updateStudentProfile = async (req, res) => {
  try {
    const { name, phone, country } = req.body;
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found.'
      });
    }

    if (name) user.name = name;
    if (phone !== undefined) user.phone = phone;
    if (country !== undefined) user.country = country;

    await user.save({ validateModifiedOnly: true });

    if (user.zohoContactId && updateZohoContact) {
      try {
        const nameParts = user.name.trim().split(' ');
        const firstName = nameParts.length > 1 ? nameParts.slice(0, -1).join(' ') : 'Student';
        const lastName = nameParts.length > 1 ? nameParts[nameParts.length - 1] : nameParts[0];

        await updateZohoContact(user.zohoContactId, {
          firstName,
          lastName,
          phone: user.phone,
          country: user.country
        });
      } catch (zohoErr) {
        console.error('[Auth] Zoho update warning (non-fatal):', zohoErr.message);
      }
    }

    return res.status(200).json({
      success: true,
      message: 'Profile updated successfully.',
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          phone: user.phone,
          country: user.country,
          zohoContactId: user.zohoContactId
        }
      }
    });
  } catch (error) {
    console.error('[Auth Update Profile Error]:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Server error updating profile.'
    });
  }
};

// Aliases for compatibility
export const registerStudent = register;
export const loginUser = login;
export const getCurrentUser = getMe;
export const updateProfile = updateStudentProfile;
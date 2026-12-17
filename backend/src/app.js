import express from 'express';
import cors from 'cors';
import path from 'path';
import axios from 'axios';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { fileURLToPath } from 'url';

import { User } from './models/User.js';
import { University } from './models/University.js';
import { Program } from './models/Program.js';
import { Application } from './models/Application.js';
import { getZohoAccessToken } from './services/zoho/zohoAuth.service.js';

import leadRoutes from './routes/lead.routes.js';
import authRoutes from './routes/auth.routes.js';
import catalogRoutes from './routes/catalog.routes.js';
import applicationRoutes from './routes/application.routes.js';
import documentRoutes from './routes/document.routes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded documents statically
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// API Routes
app.use('/api/v1/leads', leadRoutes);
app.use('/api/v1/inquiries', leadRoutes); // Alias route so both /leads and /inquiries resolve
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/catalog', catalogRoutes);
app.use('/api/v1', catalogRoutes); // Enables /api/v1/programs and /api/v1/universities
app.use('/api/v1/applications', applicationRoutes);
app.use('/api/v1/documents', documentRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Spearhead Backend MVP is running smoothly!' });
});

// Seed helper: Creates test University, Program, AND Spearhead Manager
app.post('/api/seed-test-data', async (req, res) => {
  try {
    // 1. Seed University
    let uni = await University.findOne({ name: 'Istanbul Technical University' });
    if (!uni) {
      uni = await University.create({
        name: 'Istanbul Technical University',
        city: 'Istanbul',
        type: 'Public',
        isPublished: true,
        submissionChannel: 'Email',
      });
    }

    // 2. Seed Program
    let program = await Program.findOne({ name: 'Computer Engineering (BS)' });
    if (!program) {
      program = await Program.create({
        universityId: uni._id,
        name: 'Computer Engineering (BS)',
        degree: 'Bachelor',
        discipline: 'Engineering',
        language: 'English',
        tuitionFee: 4500,
        currency: 'USD',
        isPublished: true,
        intakes: [{ name: 'Fall 2025', deadline: new Date('2025-08-31'), status: 'open' }],
      });
    }

    // 3. Seed Manager user for Staff RBAC actions (UR-MG-06)
    let staff = await User.findOne({ email: 'manager@spearhead.com' });
    if (!staff) {
      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash('Password123!', salt);
      staff = await User.create({
        name: 'Spearhead Manager',
        email: 'manager@spearhead.com',
        phone: '+905550001122',
        password: passwordHash,
        role: 'manager',
      });
    }

    const staffToken = jwt.sign(
      { id: staff._id, role: staff.role },
      process.env.JWT_SECRET || 'spearhead_dev_secret',
      { expiresIn: '7d' }
    );

    const latestApp = await Application.findOne().sort({ createdAt: -1 });

    res.json({
      success: true,
      message: 'Test University, Program, and Manager ready!',
      universityId: uni._id,
      programId: program._id,
      programName: program.name,
      staffToken: staffToken,
      latestApplicationId: latestApp ? latestApp._id : null,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Inspector route
app.get('/api/inspect-deals', async (req, res) => {
  try {
    const token = await getZohoAccessToken();
    const dealsRes = await axios.get(
      `${process.env.ZOHO_API_URL}/crm/v3/Deals?fields=id,Deal_Name,Pipeline,Stage,Layout`,
      { headers: { Authorization: `Zoho-oauthtoken ${token}` } }
    );

    res.json({
      success: true,
      deals: dealsRes.data?.data,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.response?.data || error.message });
  }
});

// Catch-all 404 handler that ALWAYS returns JSON
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `API route not found: ${req.method} ${req.originalUrl}`,
  });
});

// Global error handler that ALWAYS returns JSON
app.use((err, req, res, next) => {
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

export default app;
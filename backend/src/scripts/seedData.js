import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import User from '../models/User.js';
import University from '../models/University.js';
import Program from '../models/Program.js';

const seedDatabase = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/spearhead_mvp';
    console.log(`Connecting to MongoDB for seeding...`);
    await mongoose.connect(mongoUri);

    console.log('--- Seeding Staff Users ---');
    // Ensure Manager Account
    const managerExists = await User.findOne({ email: 'manager@spearhead.com' });
    if (!managerExists) {
      await User.create({
        name: 'Spearhead Operations Manager',
        email: 'manager@spearhead.com',
        password: 'Password123!',
        role: 'manager',
        country: 'United Kingdom'
      });
      console.log('✅ Created Staff Manager: manager@spearhead.com / Password123!');
    } else {
      console.log('ℹ️ Manager account already exists.');
    }

    console.log('--- Seeding Universities ---');
    let oxford = await University.findOne({ name: 'University of Oxford' });
    if (!oxford) {
      oxford = await University.create({
        name: 'University of Oxford',
        country: 'United Kingdom',
        city: 'Oxford',
        description: 'World-leading collegiate research university located in Oxford, England.',
        website: 'https://www.ox.ac.uk'
      });
      console.log('✅ Created University of Oxford');
    }

    let munich = await University.findOne({ name: 'Technical University of Munich' });
    if (!munich) {
      munich = await University.create({
        name: 'Technical University of Munich',
        country: 'Germany',
        city: 'Munich',
        description: 'Top European technical university renowned for engineering and computer science.',
        website: 'https://www.tum.de'
      });
      console.log('✅ Created Technical University of Munich');
    }

    let toronto = await University.findOne({ name: 'University of Toronto' });
    if (!toronto) {
      toronto = await University.create({
        name: 'University of Toronto',
        country: 'Canada',
        city: 'Toronto',
        description: 'Canada’s leading institution of learning, discovery and knowledge creation.',
        website: 'https://www.utoronto.ca'
      });
      console.log('✅ Created University of Toronto');
    }

    console.log('--- Seeding Programs ---');
    const existingProgramsCount = await Program.countDocuments();
    if (existingProgramsCount === 0) {
      await Program.create([
        {
          title: 'MSc in Advanced Computer Science',
          university: oxford._id,
          degreeLevel: "Master's",
          discipline: 'Computer Science & IT',
          tuitionFee: 32500,
          currency: 'GBP',
          duration: '1 Year',
          intakes: ['Fall 2025', 'Spring 2026'],
          overview: 'Intensive master program covering algorithms, machine learning, and systems architecture.'
        },
        {
          title: 'BSc in Software Engineering',
          university: munich._id,
          degreeLevel: "Bachelor's",
          discipline: 'Engineering',
          tuitionFee: 3000,
          currency: 'EUR',
          duration: '3 Years',
          intakes: ['Fall 2025'],
          overview: 'Undergraduate engineering degree in Munich with strong industry collaboration.'
        },
        {
          title: 'Master of Global Business Administration (MBA)',
          university: toronto._id,
          degreeLevel: "Master's",
          discipline: 'Business & Management',
          tuitionFee: 48000,
          currency: 'CAD',
          duration: '2 Years',
          intakes: ['Fall 2025', 'Winter 2026'],
          overview: 'Top-tier executive and business management degree located in downtown Toronto.'
        }
      ]);
      console.log('✅ Seeded 3 Core Programs.');
    } else {
      console.log(`ℹ️ Programs already exist (${existingProgramsCount} found).`);
    }

    console.log('\n🎉 Database Seeding Complete! You can now log in freely.');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seeding failed:', err);
    process.exit(1);
  }
};

seedDatabase();
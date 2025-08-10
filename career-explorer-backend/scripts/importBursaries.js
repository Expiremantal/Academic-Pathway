// scripts/importBursaries.js
const mongoose = require('mongoose');
const Bursary = require('../models/Bursary');

const fs = require('fs');
const path = require('path');
const { validate: isUrl } = require('is-url');

// Load environment variables
require('dotenv').config();

// Enhanced data validation
const validateBursary = (bursary) => {
  if (!bursary.name || !bursary.mainCategory || !bursary.subCategory) {
    return false;
  }
  if (!bursary.link || !isUrl(bursary.link)) {
    return false;
  }
  return true;
};

const importData = async () => {
  try {
    await connectDB();
    
    // Clear existing data
    await Bursary.deleteMany();
    console.log('Existing data cleared...');
    
    // Load and validate data
    const filePath = path.join(__dirname, '..', 'data', 'bursaries.json');
    const rawData = fs.readFileSync(filePath, 'utf-8');
    const bursaries = JSON.parse(rawData);
    
    const validBursaries = bursaries.filter(validateBursary);
    const invalidCount = bursaries.length - validBursaries.length;
    
    if (invalidCount > 0) {
      console.warn(`Warning: ${invalidCount} invalid bursaries were skipped`);
    }
    
    // Insert valid data
    await Bursary.insertMany(validBursaries);
    console.log(`${validBursaries.length} bursaries imported successfully`);
    
    process.exit();
  } catch (err) {
    console.error('Import failed:', err);
    process.exit(1);
  }
};

// Run import
importData();
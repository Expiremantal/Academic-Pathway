// models/Bursary.js
const mongoose = require('mongoose');

const bursarySchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true,
    trim: true,
    unique: true
  },
  mainCategory: {
    type: String,
    required: true
  },
  subCategory: { 
    type: String, 
    required: true
  },
  description: { 
    type: String, 
    required: true
  },
  coverage: { 
    type: String, 
    required: true
  },
  requirements: { 
    type: [String], 
    required: true
  },
  link: { 
    type: String, 
    required: true
  },
  deadline: Date,
  isActive: { 
    type: Boolean, 
    default: true 
  }
}, { timestamps: true });

module.exports = mongoose.model('Bursary', bursarySchema);
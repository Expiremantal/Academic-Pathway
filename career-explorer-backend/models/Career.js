const mongoose = require('mongoose');

const careerSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  demandLevel: {
    type: String,
    enum: ['High', 'Medium', 'Low'],
    required: true
  },
  averageSalary: {
    entryLevel: Number,
    experienced: Number
  },
  sector: {
    type: String,
    enum: ['Public', 'Private', 'Both']
  },
  SETA: String, // Relevant Sector Education and Training Authority
  generalRequirements: {
  type: [{
    name: { type: String, required: true },
    minPercentage: { type: Number, required: true }
  }],
  default:[],
},
  typicalCareerPaths: [{ type: String }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Career', careerSchema);
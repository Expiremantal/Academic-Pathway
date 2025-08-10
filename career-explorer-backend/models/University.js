const mongoose = require('mongoose');

const subjectSchema = new mongoose.Schema({
  name: { type: String, required: true },
  minPercentage: { type: Number, required: true },
  code: { type: String }
});

const accreditationSchema = new mongoose.Schema({
  body: { type: String, default: 'CHE' },
  status: { 
    type: String, 
    enum: ['Fully Accredited', 'Provisional', 'Conditional', 'Not Accredited'],
    required: true 
  },
  until: { type: String },  // Can be Date or String like "2030"
  reviewDate: { type: String }
});

const feeSchema = new mongoose.Schema({
  localPerYear: { type: Number, required: true },
  internationalPerYear: { type: Number },
  paymentPlans: { type: Boolean, default: false },
  discounts: [String],
  includes: [String],
  valueAdd: [String],
  paymentOptions: [String]
});

const scholarshipSchema = new mongoose.Schema({
  name: String,
  coverage: String,
  requirements: String
});

const programSchema = new mongoose.Schema({
  career: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Career',
    required: true 
  },
  programName: { type: String, required: true },
  durationYears: { type: Number, required: true },
  minPercentage: { type: Number, required: true },
  apsScore: { type: Number },
  additionalRequirements: { type: String },
  universitySpecificSubjects: [subjectSchema],
  accreditation: accreditationSchema,
  applicationDeadlines: {
    local: { type: String },
    international: { type: String }
  },
  fees: feeSchema,
  deliveryMode: { type: [String] },
  campus: { type: String },
  notes: { type: String },
  scholarships: [scholarshipSchema],
  industryPartners: [String],
  specializations: [String],
  programStructure: {
    firstYear: String,
    finalYear: String
  },
  supportServices: [String],
  recognition: { type: String },
  uniqueFeatures: [String],
  industryLinks: [String],
  communityComponents: [String],
  partners: [String],
  techComponents: [String],
  techPartners: [String],
  specialFeatures: [String],
  successStories: [String],
  simulationComponents: [String],
  techProvided: [String],
  guaranteedPlacements: { type: [String] },
  corporatePartners: [String],
  classTimes: { type: String }
}, { _id: true });

const universitySchema = new mongoose.Schema({
  name: { type: String, required: true },
  website: { 
    type: String, 
    required: true,
    validate: {
      validator: function(v) {
        return /^(http|https):\/\/[^ "]+$/.test(v);
      },
      message: props => `${props.value} is not a valid URL!`
    }
  },
  location: { type: String, required: true },
  logo: { type: String },
  description: { type: String },
  province: { 
    type: String,
    enum: ['Eastern Cape', 'Free State', 'Gauteng', 'KwaZulu-Natal', 
           'Limpopo', 'Mpumalanga', 'North West', 'Northern Cape', 'Western Cape'],
    required: true
  },
  type: {
    type: String,
    enum: ['Traditional', 'University of Technology', 'Comprehensive'],
    required: true
  },
  nsfasApproved: { type: Boolean, default: false },
  programs: [programSchema]
}, { timestamps: true });

module.exports = mongoose.model('University', universitySchema);
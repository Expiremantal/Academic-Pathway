const express = require('express');
const router = express.Router();
const University = require('../models/University');

// GET all universities with populated career data
router.get('/', async (req, res) => {
  try {
    const universities = await University.find()
      .populate({
        path: 'programs.career',
        select: 'name description generalRequirements typicalCareerPaths'
      });
    res.json(universities);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST create a single university
router.post('/', async (req, res) => {
  try {
    const university = new University({
      name: req.body.name,
      website: req.body.website,
      location: req.body.location,
      province: req.body.province,
      type: req.body.type,
      logo: req.body.logo,
      description: req.body.description,
      programs: req.body.programs.map(program => ({
        career: program.career,
        programName: program.programName,
        durationYears: program.durationYears,
        minPercentage: program.minPercentage,
        apsScore: program.apsScore,
        additionalRequirements: program.additionalRequirements,
        universitySpecificSubjects: program.universitySpecificSubjects,
        notes: program.notes
      }))
    });

    const savedUniversity = await university.save();
    res.status(201).json(savedUniversity);
  } catch (err) {
    res.status(400).json({
      message: err.message,
      details: err.errors
    });
  }
});

// POST batch create universities
router.post('/batch', async (req, res) => {
  try {
    if (!Array.isArray(req.body)) {
      return res.status(400).json({ message: 'Request body must be an array of universities' });
    }

    const universitiesToInsert = req.body.map(u => ({
      name: u.name,
      website: u.website,
      location: u.location,
      province: u.province,
      type: u.type,
      logo: u.logo,
      description: u.description,
      programs: u.programs.map(program => ({
        career: program.career,
        programName: program.programName,
        durationYears: program.durationYears,
        minPercentage: program.minPercentage,
        apsScore: program.apsScore,
        additionalRequirements: program.additionalRequirements,
        universitySpecificSubjects: program.universitySpecificSubjects,
        notes: program.notes
      }))
    }));

    const inserted = await University.insertMany(universitiesToInsert);
    res.status(201).json(inserted);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET single university by ID
router.get('/:id', async (req, res) => {
  try {
    const university = await University.findById(req.params.id)
      .populate({
        path: 'programs.career',
        select: 'name description generalRequirements typicalCareerPaths'
      });

    if (!university) {
      return res.status(404).json({ message: 'University not found' });
    }
    res.json(university);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PATCH to add a program to a university
router.patch('/:id/programs', async (req, res) => {
  try {
    const { career, programName, durationYears, minPercentage, apsScore, additionalRequirements, universitySpecificSubjects, notes } = req.body;

    if (!career || !programName || !durationYears || !minPercentage) {
      return res.status(400).json({ message: 'Missing required program fields' });
    }

    const university = await University.findById(req.params.id);
    if (!university) return res.status(404).json({ message: 'University not found' });

    university.programs.push({
      career,
      programName,
      durationYears,
      minPercentage,
      apsScore,
      additionalRequirements,
      universitySpecificSubjects,
      notes
    });

    await university.save();
    res.json(university);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST to add programs to multiple universities in one batch
router.post('/programs/batch', async (req, res) => {
  try {
    if (!Array.isArray(req.body)) {
      return res.status(400).json({ message: 'Request body must be an array of university updates' });
    }

    const operations = req.body.map(update => ({
      updateOne: {
        filter: { _id: update.universityId },
        update: { $push: { programs: { $each: update.programs } } }
      }
    }));

    const result = await University.bulkWrite(operations);
    
    // Fetch updated universities with populated programs
    const universityIds = req.body.map(u => u.universityId);
    const updatedUniversities = await University.find({ 
      _id: { $in: universityIds } 
    }).populate('programs.career');

    res.json({
      matchedCount: result.matchedCount,
      modifiedCount: result.modifiedCount,
      universities: updatedUniversities
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

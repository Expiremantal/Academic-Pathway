const express = require('express');
const router = express.Router();
const Career = require('../models/Career');

// routes/careers.js - Modified GET endpoint
router.get('/', async (req, res) => {
  try {
    const careers = await Career.find().select(
      'name description generalRequirements demandLevel averageSalary sector'
    );
    res.json(careers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST create new career template
router.post('/', async (req, res) => {
  try {
    const career = new Career({
      name: req.body.name,
      description: req.body.description,
      demandLevel: req.body.demandLevel, // ✅ Include this
      averageSalary: req.body.averageSalary,
      sector: req.body.sector,
      SETA: req.body.SETA,
      generalRequirements: req.body.generalRequirements,
      typicalCareerPaths: req.body.typicalCareerPaths
    });

    const newCareer = await career.save();
    res.status(201).json(newCareer);
  } catch (err) {
    res.status(400).json({ 
      message: err.message,
      errors: err.errors 
    });
  }
});

// Add this new endpoint to your existing careers router
router.post('/calculate', async (req, res) => {
  try {
    const { subjectScores } = req.body;
    
    if (!subjectScores || typeof subjectScores !== 'object') {
      return res.status(400).json({ message: 'Invalid subject scores provided' });
    }

    // 1. Find matching careers
    const eligibleCareers = await Career.aggregate([
      {
        $match: {
          $and: Object.entries(subjectScores).map(([subject, score]) => ({
            'generalRequirements.name': subject,
            'generalRequirements.minPercentage': { $lte: Number(score) }
          }))
        }
      },
      {
        $lookup: {
          from: 'universities',
          localField: '_id',
          foreignField: 'programs.career',
          as: 'offeredAt'
        }
      },
      {
        $addFields: {
          offeredAt: {
            $map: {
              input: '$offeredAt',
              as: 'uni',
              in: {
                name: '$$uni.name',
                _id: '$$uni._id',
                programs: {
                  $filter: {
                    input: '$$uni.programs',
                    as: 'program',
                    cond: { $eq: ['$$program.career', '$_id'] }
                  }
                }
              }
            }
          }
        }
      },
      {
        $sort: { demandLevel: 1 } // High demand first
      }
    ]);

    res.json(eligibleCareers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
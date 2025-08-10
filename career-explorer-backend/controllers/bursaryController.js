// controllers/bursaryController.js
const Bursary = require('../models/Bursary');

exports.getAllBursaries = async (req, res) => {
  try {
    const bursaries = await Bursary.find({ isActive: true });
    
    // Group by category and subcategory
    const categorized = bursaries.reduce((acc, bursary) => {
      if (!acc[bursary.mainCategory]) {
        acc[bursary.mainCategory] = {
          name: bursary.mainCategory,
          subCategories: {}
        };
      }
      
      if (!acc[bursary.mainCategory].subCategories[bursary.subCategory]) {
        acc[bursary.mainCategory].subCategories[bursary.subCategory] = [];
      }
      
      acc[bursary.mainCategory].subCategories[bursary.subCategory].push({
        id: bursary._id,
        name: bursary.name,
        description: bursary.description,
        coverage: bursary.coverage,
        requirements: bursary.requirements,
        link: bursary.link,
        deadline: bursary.deadline,
        isActive: bursary.isActive
      });
      
      return acc;
    }, {});
    
    res.status(200).json({
      success: true,
      count: bursaries.length,
      data: categorized
    });
  } catch (err) {
    res.status(500).json({ 
      success: false,
      message: err.message 
    });
  }
};

// Keep other controller methods the same
exports.createBursary = async (req, res) => {
  const bursary = new Bursary(req.body);
  try {
    const newBursary = await bursary.save();
    res.status(201).json(newBursary);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updateBursary = async (req, res) => {
  try {
    const updatedBursary = await Bursary.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updatedBursary);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteBursary = async (req, res) => {
  try {
    await Bursary.findByIdAndDelete(req.params.id);
    res.json({ message: 'Bursary deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Add this to your existing controller exports
exports.createBatchBursaries = async (req, res) => {
  try {
    const bursaries = req.body;
    
    if (!Array.isArray(bursaries)) {
      return res.status(400).json({
        success: false,
        message: "Expected an array of bursaries"
      });
    }

    const results = {
      total: bursaries.length,
      success: 0,
      errors: 0,
      details: []
    };

    for (const bursaryData of bursaries) {
      try {
        // Check for existing bursary
        const exists = await Bursary.findOne({ name: bursaryData.name });
        if (exists) {
          results.errors++;
          results.details.push({
            name: bursaryData.name,
            status: "skipped",
            reason: "Already exists"
          });
          continue;
        }

        const bursary = new Bursary(bursaryData);
        await bursary.save();
        results.success++;
        results.details.push({
          name: bursaryData.name,
          status: "created",
          id: bursary._id
        });
      } catch (err) {
        results.errors++;
        results.details.push({
          name: bursaryData.name,
          status: "error",
          error: err.message
        });
      }
    }

    res.status(201).json({
      success: true,
      message: `Batch processed. ${results.success} created, ${results.errors} failed.`,
      results
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server error during batch processing",
      error: err.message
    });
  }
};
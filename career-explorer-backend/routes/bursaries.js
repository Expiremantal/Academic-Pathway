const express = require('express');
const router = express.Router();
const {
  getAllBursaries,
  createBursary,
  updateBursary,
  deleteBursary,
  createBatchBursaries // ADD THIS IMPORT
} = require('../controllers/bursaryController');

// Existing routes
router.get('/', getAllBursaries);
router.post('/', createBursary);
router.patch('/:id', updateBursary);
router.delete('/:id', deleteBursary);

// Add batch route
router.post('/batch', createBatchBursaries); // Now properly imported

module.exports = router;
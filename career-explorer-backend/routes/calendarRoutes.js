const express = require('express');
const router = express.Router();
const CalendarEvent = require('../models/CalendarEvent');
const University = require('../models/University');


// GET all calendar events
router.get('/', async (req, res) => {
  try {
    const { category, universityId, upcoming } = req.query;
    
    const filter = {};
    
    if (category) filter.category = category;
    if (universityId) filter.universityId = universityId;
    
    if (upcoming === 'true') {
      filter.date = { $gte: new Date() };
    }
    
    const events = await CalendarEvent.find(filter)
      .populate('universityId', 'name logo location')
      .sort({ date: 1 });
      
    res.json({
      success: true,
      data: events
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch calendar events',
      error: err.message
    });
  }
});

// GET single calendar event
router.get('/:id', async (req, res) => {
  try {
    const event = await CalendarEvent.findById(req.params.id)
      .populate('universityId', 'name logo location');
      
    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }
    
    res.json({
      success: true,
      data: event
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch event',
      error: err.message
    });
  }
});

// POST create new calendar event
router.post('/', async (req, res) => {
  try {
    // Validate university exists
    const university = await University.findById(req.body.universityId);
    if (!university) {
      return res.status(400).json({
        success: false,
        message: 'University not found'
      });
    }
    
    const event = new CalendarEvent({
      ...req.body,
      createdBy: req.user?._id // If using authentication
    });
    
    await event.save();
    
    res.status(201).json({
      success: true,
      data: event
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: 'Failed to create event',
      error: err.message
    });
  }
});

// PUT update calendar event
router.put('/:id', async (req, res) => {
  try {
    // Validate university exists if being updated
    if (req.body.universityId) {
      const university = await University.findById(req.body.universityId);
      if (!university) {
        return res.status(400).json({
          success: false,
          message: 'University not found'
        });
      }
    }
    
    const event = await CalendarEvent.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('universityId', 'name logo location');
    
    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }
    
    res.json({
      success: true,
      data: event
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: 'Failed to update event',
      error: err.message
    });
  }
});

// DELETE calendar event
router.delete('/:id', async (req, res) => {
  try {
    const event = await CalendarEvent.findByIdAndDelete(req.params.id);
    
    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Event deleted successfully'
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete event',
      error: err.message
    });
  }
});

// GET events by university ID
router.get('/university/:universityId', async (req, res) => {
  try {
    const { category, upcoming } = req.query;
    const filter = { universityId: req.params.universityId };
    
    if (category) filter.category = category;
    if (upcoming === 'true') filter.date = { $gte: new Date() };
    
    const events = await CalendarEvent.find(filter)
      .populate('universityId', 'name logo location')
      .sort({ date: 1 });
      
    res.json({
      success: true,
      data: events
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch university events',
      error: err.message
    });
  }
});

// GET upcoming events (for alerts)
router.get('/upcoming/alerts', async (req, res) => {
  try {
    const today = new Date();
    const alertWindow = new Date();
    alertWindow.setDate(today.getDate() + 7); // Next 7 days
    
    const events = await CalendarEvent.find({
      date: { $gte: today, $lte: alertWindow }
    })
    .populate('universityId', 'name logo location')
    .sort({ date: 1 });
    
    res.json({
      success: true,
      data: events
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch upcoming alerts',
      error: err.message
    });
  }
});

module.exports = router;
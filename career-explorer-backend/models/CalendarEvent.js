const mongoose = require('mongoose');

const calendarEventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  universityId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'University',
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  type: {
    type: String,
    required: true
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium'
  },
  notes: {
    type: String,
    default: ''
  },
  category: {
    type: String,
    enum: ['application', 'financial', 'exam', 'accommodation'],
    default: 'application'
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  alertDays: {
    type: Number,
    default: 7
  }
}, {
  timestamps: true
});

// Index for faster querying
calendarEventSchema.index({ date: 1 });
calendarEventSchema.index({ universityId: 1 });
calendarEventSchema.index({ category: 1 });

const CalendarEvent = mongoose.model('CalendarEvent', calendarEventSchema);

module.exports = CalendarEvent;
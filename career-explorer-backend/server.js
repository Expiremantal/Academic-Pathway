const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');



const cors = require('cors');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // for parsing application/json

// Import routers
const careersRouter = require('./routes/careers');
const universitiesRouter = require('./routes/universities');
const bursariesRouter = require('./routes/bursaries');
const calendarRoutes = require('./routes/calendarRoutes');

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

// Use routers
app.use('/api/careers', careersRouter);
app.use('/api/universities', universitiesRouter);
app.use('/api/bursaries', bursariesRouter);
app.use('/api/calendar-events', calendarRoutes);
// Basic root route
app.get('/', (req, res) => {
  res.send('Career Explorer API running');
});

// Handle 404
app.use((req, res) => {
  res.status(404).json({ message: 'Not Found' });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');

const app = express();
const PORT = process.env.PORT || 5000;

// Security Middlewares
app.use(helmet()); 
app.use(cors());
app.use(express.json()); // Body parser

// Database Connection Mock (or real if URI provided)
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/careerflow';
mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB connected successfully'))
  .catch(err => console.error('MongoDB connection error:', err));

// Route Imports
const authRoutes = require('./routes/auth');
const subscriptionRoutes = require('./routes/subscription');

// Routes Setup
app.use('/api/auth', authRoutes);
app.use('/api/subscriptions', subscriptionRoutes);

// Basic healthcheck route
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'CareerFlow API is running' });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

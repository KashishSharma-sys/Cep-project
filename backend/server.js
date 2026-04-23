require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const seedDatabase = require('./config/seed');

const authRoutes = require('./routes/auth');
const donorRoutes = require('./routes/donors');
const bloodBankRoutes = require('./routes/bloodbanks');
const adminRoutes = require('./routes/admin');

const app = express();

// Connect DB
connectDB().then(async () => {
  const User = require('./models/User');
  await seedDatabase(User);
});

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}));
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/donors', donorRoutes);
app.use('/api/bloodbanks', bloodBankRoutes);
app.use('/api/admin', adminRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'HemoLink API is running 🩸', timestamp: new Date() });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 HemoLink API running on port ${PORT}`);
});

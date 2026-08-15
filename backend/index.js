import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import periodRoutes from './routes/periodRoutes.js';
import dailyLogRoutes from './routes/dailyLogRoutes.js';
import profileRoutes from './routes/profileRoutes.js';
import seedRoutes from './routes/seedRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Database connection
connectDB();

// Root welcome endpoint
app.get('/', (req, res) => {
  res.json({ message: 'CycleWise API is running smoothly!' });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/periods', periodRoutes);
app.use('/api/daily-logs', dailyLogRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/seed', seedRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  const isConnected = mongoose.connection.readyState === 1;
  const statusMap = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };
  
  res.json({
    status: isConnected ? 'ok' : 'degraded',
    mongodb: {
      connected: isConnected,
      state: statusMap[mongoose.connection.readyState] || 'unknown',
      host: mongoose.connection.host || '127.0.0.1',
      dbName: mongoose.connection.name || 'cyclewise',
      uri: (process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/cyclewise').replace(/\/\/([^:]+):([^@]+)@/, '//***:***@'),
    },
    timestamp: new Date().toISOString(),
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`[CycleWise Backend] Server listening on http://127.0.0.1:${PORT}`);
});

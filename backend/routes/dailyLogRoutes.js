import express from 'express';
import mongoose from 'mongoose';
import DailyLog from '../models/DailyLog.js';

const router = express.Router();

const checkConnected = (res) => {
  if (mongoose.connection.readyState !== 1) {
    res.status(503).json({
      error: 'MongoDB database is disconnected or connecting.',
    });
    return false;
  }

  return true;
};

// GET daily logs for a specific user
router.get('/', async (req, res) => {
  if (!checkConnected(res)) return;

  try {
    const email = req.query.email;

    if (!email) {
      return res.status(400).json({
        error: 'User email is required',
      });
    }

    const userEmail = email.toLowerCase().trim();

    const logsList = await DailyLog.find({
      userEmail,
    });

    const logsMap = {};

    logsList.forEach((log) => {
      logsMap[log.dateKey] = {
        mood: log.mood,
        symptoms: log.symptoms,
        flow: log.flow,
        energy: log.energy,
        sleep: log.sleep,
        notes: log.notes,
      };
    });

    res.json(logsMap);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

// POST save daily log for a specific user and date
router.post('/', async (req, res) => {
  if (!checkConnected(res)) return;

  try {
    const { email, dateKey, logData } = req.body;

    if (!email) {
      return res.status(400).json({
        error: 'User email is required',
      });
    }

    if (!dateKey) {
      return res.status(400).json({
        error: 'dateKey is required',
      });
    }

    const userEmail = email.toLowerCase().trim();

    await DailyLog.findOneAndUpdate(
      {
        userEmail,
        dateKey,
      },
      {
        userEmail,
        dateKey,
        ...logData,
      },
      {
        new: true,
        upsert: true,
      }
    );

    const logsList = await DailyLog.find({
      userEmail,
    });

    const logsMap = {};

    logsList.forEach((log) => {
      logsMap[log.dateKey] = {
        mood: log.mood,
        symptoms: log.symptoms,
        flow: log.flow,
        energy: log.energy,
        sleep: log.sleep,
        notes: log.notes,
      };
    });

    res.json(logsMap);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

export default router;
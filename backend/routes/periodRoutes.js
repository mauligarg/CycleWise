import express from 'express';
import mongoose from 'mongoose';
import Period from '../models/Period.js';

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

// GET periods for a specific user
router.get('/', async (req, res) => {
  if (!checkConnected(res)) return;

  try {
    const email = req.query.email;

    if (!email) {
      return res.status(400).json({
        error: 'User email is required',
      });
    }

    const periods = await Period.find({
      userEmail: email.toLowerCase().trim(),
    }).sort({ startDate: -1 });

    res.json(periods);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST save / update period record
router.post('/', async (req, res) => {
  if (!checkConnected(res)) return;

  try {
    const { email, ...record } = req.body;

    if (!email) {
      return res.status(400).json({
        error: 'User email is required',
      });
    }

    const userEmail = email.toLowerCase().trim();

    let period;

    if (record.id) {
      period = await Period.findOneAndUpdate(
        {
          id: record.id,
          userEmail,
        },
        {
          ...record,
          userEmail,
        },
        {
          new: true,
          upsert: true,
        }
      );
    } else {
      const newId = `p-${Date.now()}`;

      period = await Period.create({
        ...record,
        id: newId,
        userEmail,
      });
    }

    const allPeriods = await Period.find({
      userEmail,
    }).sort({ startDate: -1 });

    res.json(allPeriods);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE period record
router.delete('/:id', async (req, res) => {
  if (!checkConnected(res)) return;

  try {
    const { id } = req.params;
    const email = req.query.email;

    if (!email) {
      return res.status(400).json({
        error: 'User email is required',
      });
    }

    const userEmail = email.toLowerCase().trim();

    await Period.deleteOne({
      id,
      userEmail,
    });

    const allPeriods = await Period.find({
      userEmail,
    }).sort({ startDate: -1 });

    res.json(allPeriods);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
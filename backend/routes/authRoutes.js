import express from 'express';
import User from '../models/User.js';
import Profile from '../models/Profile.js';

const router = express.Router();

// GET current session
router.get('/me', async (req, res) => {
  try {
    const profile = await Profile.findOne();

    if (profile) {
      return res.json({
        isAuthenticated: true,
        user: {
          name: profile.name,
          email: profile.email,
          avatar: profile.avatar || '🌸',
        },
      });
    }

    res.json({
      isAuthenticated: false,
      user: null,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: 'Email and password are required',
      });
    }

    const user = await User.findOne({
      email: email.toLowerCase().trim(),
    });

    if (!user) {
      return res.status(401).json({
        error: 'Account not found. Please create an account first.',
      });
    }

    if (user.password !== password) {
      return res.status(401).json({
        error: 'Incorrect password.',
      });
    }

    res.json({
      isAuthenticated: true,
      user: {
        name: user.name,
        email: user.email,
        avatar: user.avatar,
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST Register
router.post('/register', async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      typicalCycleLength,
    } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        error: 'Name, email and password are required',
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        error: 'An account with this email already exists.',
      });
    }

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password,
    });

    // Create profile for this user
    await Profile.create({
      name: user.name,
      email: user.email,
      typicalCycleLength: Number(typicalCycleLength) || 28,
    });

    res.status(201).json({
      isAuthenticated: true,
      user: {
        name: user.name,
        email: user.email,
        avatar: user.avatar,
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
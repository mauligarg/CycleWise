import express from 'express';
import User from '../models/User.js';
import Profile from '../models/Profile.js';

const router = express.Router();

// GET user profile (merged User & Profile)
router.get('/', async (req, res) => {
  try {
    const email = req.query.email;

    if (!email) {
      return res.status(400).json({
        error: 'User email is required',
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    // Check User model first
    let user = await User.findOne({ email: normalizedEmail });
    let profile = await Profile.findOne({ email: normalizedEmail });

    if (!user && !profile) {
      user = await User.create({
        name: email.split('@')[0],
        email: normalizedEmail,
        password: 'password123',
        avatar: '🌸',
        typicalCycleLength: 28,
        typicalPeriodDuration: 5,
        healthGoals: ['Cycle Regularity', 'Symptom Tracking'],
        remindersEnabled: true,
        bio: ''
      });
    }

    const mergedData = {
      name: user?.name || profile?.name || 'User Profile',
      email: normalizedEmail,
      avatar: user?.avatar || profile?.avatar || '🌸',
      typicalCycleLength: user?.typicalCycleLength || profile?.typicalCycleLength || 28,
      typicalPeriodDuration: user?.typicalPeriodDuration || profile?.typicalPeriodDuration || 5,
      healthGoals: user?.healthGoals || profile?.healthGoals || ['Cycle Regularity', 'Symptom Tracking'],
      remindersEnabled: user?.remindersEnabled ?? profile?.remindersEnabled ?? true,
      bio: user?.bio || profile?.bio || ''
    };

    res.json(mergedData);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update user profile (updates both User and Profile in MongoDB)
router.put('/', async (req, res) => {
  try {
    const { email, ...profileData } = req.body;

    if (!email) {
      return res.status(400).json({
        error: 'User email is required',
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    // Update or create User in Mongo
    let user = await User.findOne({ email: normalizedEmail });
    if (user) {
      Object.assign(user, profileData);
      await user.save();
    } else {
      user = await User.create({
        ...profileData,
        email: normalizedEmail,
        password: 'password123'
      });
    }

    // Update or create Profile in Mongo to keep parity
    let profile = await Profile.findOne({ email: normalizedEmail });
    if (profile) {
      Object.assign(profile, profileData);
      await profile.save();
    } else {
      profile = await Profile.create({
        ...profileData,
        email: normalizedEmail
      });
    }

    const mergedResponse = {
      name: user.name,
      email: user.email,
      avatar: user.avatar,
      typicalCycleLength: user.typicalCycleLength,
      typicalPeriodDuration: user.typicalPeriodDuration,
      healthGoals: user.healthGoals,
      remindersEnabled: user.remindersEnabled,
      bio: user.bio
    };

    res.json(mergedResponse);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
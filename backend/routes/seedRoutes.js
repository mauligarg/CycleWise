import express from 'express';
import Period from '../models/Period.js';
import DailyLog from '../models/DailyLog.js';
import Profile from '../models/Profile.js';
import User from '../models/User.js';

const SAMPLE_PROFILE = {
  name: 'Sophia Bennett',
  email: 'sophia@cyclewise.app',
  avatar: '🌸',
  typicalCycleLength: 28,
  typicalPeriodDuration: 5
};

const SAMPLE_PERIODS = [
  {
    id: 'p-105',
    startDate: '2026-07-28',
    endDate: '2026-08-01',
    flowIntensity: 'Medium',
    notes: 'Normal flow, mild cramping on day 1 & 2.'
  },
  {
    id: 'p-104',
    startDate: '2026-06-30',
    endDate: '2026-07-04',
    flowIntensity: 'Medium',
    notes: 'Started on time, drank chamomile tea for cramps.'
  },
  {
    id: 'p-103',
    startDate: '2026-06-02',
    endDate: '2026-06-06',
    flowIntensity: 'Heavy',
    notes: 'Slightly heavier flow than usual on day 2.'
  },
  {
    id: 'p-102',
    startDate: '2026-05-04',
    endDate: '2026-05-09',
    flowIntensity: 'Medium',
    notes: '6 days duration, felt fatigue on day 1.'
  },
  {
    id: 'p-101',
    startDate: '2026-04-06',
    endDate: '2026-04-10',
    flowIntensity: 'Light',
    notes: 'Very mild cramps, baseline cycle length.'
  }
];

const SAMPLE_DAILY_LOGS = {
  '2026-07-28': {
    mood: 'Tired',
    symptoms: ['Cramps', 'Fatigue', 'Backache'],
    flow: 'Heavy',
    energy: 'Low',
    sleep: 'Poor',
    notes: 'First day of period. Took rest in the afternoon.'
  },
  '2026-07-29': {
    mood: 'Irritated',
    symptoms: ['Cramps', 'Bloating'],
    flow: 'Heavy',
    energy: 'Low',
    sleep: 'Average',
    notes: 'Warm water bath helped with cramps.'
  },
  '2026-07-30': {
    mood: 'Neutral',
    symptoms: ['Fatigue'],
    flow: 'Medium',
    energy: 'Medium',
    sleep: 'Good',
    notes: 'Feeling a bit more energetic.'
  },
  '2026-07-31': {
    mood: 'Good',
    symptoms: ['Bloating'],
    flow: 'Light',
    energy: 'Medium',
    sleep: 'Good',
    notes: 'Light walks in the evening.'
  },
  '2026-08-01': {
    mood: 'Happy',
    symptoms: [],
    flow: 'Light',
    energy: 'High',
    sleep: 'Good',
    notes: 'Last day of period spotting.'
  },
  '2026-08-04': {
    mood: 'Happy',
    symptoms: ['Acne'],
    flow: 'None',
    energy: 'High',
    sleep: 'Good',
    notes: 'Skin flare up, but energy is high!'
  },
  '2026-08-07': {
    mood: 'Good',
    symptoms: [],
    flow: 'None',
    energy: 'High',
    sleep: 'Good',
    notes: 'Feeling focused and productive.'
  }
};

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    await Period.deleteMany({});
    await DailyLog.deleteMany({});
    await Profile.deleteMany({});
    await User.deleteMany({});

    await Period.insertMany(SAMPLE_PERIODS);
    
    const logsToInsert = Object.entries(SAMPLE_DAILY_LOGS).map(([dateKey, data]) => ({
      dateKey,
      ...data,
    }));
    await DailyLog.insertMany(logsToInsert);

    await Profile.create(SAMPLE_PROFILE);
    await User.create({
      name: SAMPLE_PROFILE.name,
      email: SAMPLE_PROFILE.email,
      password: 'password123',
      avatar: SAMPLE_PROFILE.avatar,
    });

    res.json({ message: 'MongoDB collections successfully seeded with sample data.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;

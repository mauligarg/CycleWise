import mongoose from 'mongoose';

const ProfileSchema = new mongoose.Schema({
  name: {
    type: String,
    default: 'Sophia Bennett',
  },
  email: {
    type: String,
    default: 'sophia@cyclewise.app',
  },
  avatar: {
    type: String,
    default: '🌸',
  },
  typicalCycleLength: {
    type: Number,
    default: 28,
  },
  typicalPeriodDuration: {
    type: Number,
    default: 5,
  },
  healthGoals: {
    type: [String],
    default: ['Cycle Regularity', 'Symptom Tracking'],
  },
  remindersEnabled: {
    type: Boolean,
    default: true,
  },
  bio: {
    type: String,
    default: '',
  },
}, {
  timestamps: true,
});

export default mongoose.models.Profile || mongoose.model('Profile', ProfileSchema);

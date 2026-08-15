import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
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

export default mongoose.models.User || mongoose.model('User', UserSchema);

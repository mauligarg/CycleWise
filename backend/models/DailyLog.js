import mongoose from 'mongoose';

const DailyLogSchema = new mongoose.Schema({
  userEmail: {
    type: String,
    required: true,
    lowercase: true,
    trim: true,
  },

  dateKey: {
    type: String,
    required: true,
  },

  mood: {
    type: String,
    default: '',
  },

  symptoms: {
    type: [String],
    default: [],
  },

  flow: {
    type: String,
    default: 'None',
  },

  energy: {
    type: String,
    default: '',
  },

  sleep: {
    type: String,
    default: '',
  },

  notes: {
    type: String,
    default: '',
  },
}, {
  timestamps: true,
});

// One daily log per USER per DATE
DailyLogSchema.index(
  { userEmail: 1, dateKey: 1 },
  { unique: true }
);

export default mongoose.models.DailyLog ||
  mongoose.model('DailyLog', DailyLogSchema);
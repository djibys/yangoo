import mongoose from 'mongoose';

const HistorySchema = new mongoose.Schema(
  {
    adresse: { type: String, required: true, trim: true },
    ville: { type: String, required: true, trim: true },
    temps: { type: String, trim: true, default: '—' },
  },
  { timestamps: true }
);

export default mongoose.model('History', HistorySchema);

import mongoose from 'mongoose';

const RouteSchema = new mongoose.Schema(
  {
    from: { type: String, required: true, trim: true },
    to: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

export default mongoose.model('Route', RouteSchema);

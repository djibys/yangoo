import mongoose from 'mongoose';

const ProfileSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, trim: true },
    avatarUrl: { type: String, trim: true },
    pin: { type: String, trim: true },
  },
  { timestamps: true }
);

export default mongoose.model('Profile', ProfileSchema);

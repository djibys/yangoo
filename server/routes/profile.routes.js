import { Router } from 'express';
import Profile from '../models/Profile.js';

const router = Router();

async function ensureProfile() {
  const count = await Profile.countDocuments();
  if (count === 0) {
    await Profile.create({ name: 'Utilisateur', phone: '0000000000', pin: '' });
  }
}

router.get('/', async (_req, res) => {
  try {
    await ensureProfile();
    const p = await Profile.findOne();
    res.json(p);
  } catch (e) {
    res.status(500).json({ error: e?.message || 'Failed to get profile' });
  }
});

router.put('/', async (req, res) => {
  try {
    const { name, phone, email, avatarUrl, pin } = req.body || {};
    await ensureProfile();
    const update = { name, phone, email, avatarUrl };
    if (typeof pin === 'string') {
      update.pin = pin;
    }
    const updated = await Profile.findOneAndUpdate({}, update, { new: true });
    res.json(updated);
  } catch (e) {
    res.status(500).json({ error: e?.message || 'Failed to update profile' });
  }
});

export default router;

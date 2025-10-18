import { Router } from 'express';
import History from '../models/History.js';

const router = Router();

router.get('/', async (_req, res) => {
  try {
    const items = await History.find().sort({ createdAt: -1 }).limit(100);
    res.json(items);
  } catch (e) {
    res.status(500).json({ error: e?.message || 'Failed to list history' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { adresse, ville, temps } = req.body || {};
    if (!adresse || !ville) return res.status(400).json({ error: 'adresse and ville are required' });
    const created = await History.create({ adresse, ville, temps });
    res.status(201).json(created);
  } catch (e) {
    res.status(500).json({ error: e?.message || 'Failed to create history' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await History.findByIdAndDelete(id);
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: e?.message || 'Failed to delete' });
  }
});

export default router;

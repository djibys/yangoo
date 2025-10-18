import { Router } from 'express';
import SavedRoute from '../models/Route.js';

const router = Router();

router.get('/', async (_req, res) => {
  try {
    const items = await SavedRoute.find().sort({ createdAt: -1 }).limit(200);
    res.json(items);
  } catch (e) {
    res.status(500).json({ error: e?.message || 'Failed to list routes' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { from, to } = req.body || {};
    if (!from || !to) return res.status(400).json({ error: 'from and to are required' });
    const created = await SavedRoute.create({ from, to });
    res.status(201).json(created);
  } catch (e) {
    res.status(500).json({ error: e?.message || 'Failed to create route' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await SavedRoute.findByIdAndDelete(id);
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: e?.message || 'Failed to delete route' });
  }
});

export default router;

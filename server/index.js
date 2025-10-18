import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/yangoo';

app.use(cors());
app.use(express.json());

// --- Routers ---
import historyRouter from './routes/history.routes.js';
import profileRouter from './routes/profile.routes.js';
import routesRouter from './routes/route.routes.js';

// --- Health ---
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Mount routers
app.use('/api/history', historyRouter);
app.use('/api/profile', profileRouter);
app.use('/api/routes', routesRouter);

async function start() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('[db] connected to', MONGO_URI.replace(/\/\/.*@/, '//<credentials>@'));
    
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`[api] listening on http://localhost:${PORT}`);
      console.log(`[api] accessible from LAN at http://<YOUR_IP>:${PORT}`);
      console.log(`[api] press Ctrl+C to stop`);
    });
  } catch (err) {
    console.error('[api] failed to start', err);
    process.exit(1);
  }
}

start();

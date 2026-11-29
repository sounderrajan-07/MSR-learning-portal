// Vercel Serverless Function entry point — thin wrapper around server/
// This file lives at repo root /api/index.js so Vercel picks it up as a function.

import { connectDB } from '../server/config/db.js';
import { createApp } from '../server/app.js';
import { seedDatabase } from '../server/seeders/seed.js';
import { User } from '../server/models/index.js';

let appPromise = null;

async function getApp() {
  if (!appPromise) {
    appPromise = (async () => {
      await connectDB();
      const count = await User.countDocuments();
      if (count === 0) {
        await seedDatabase({ silent: true });
      }
      return createApp();
    })().catch((err) => {
      appPromise = null;
      throw err;
    });
  }
  return appPromise;
}

export default async function handler(req, res) {
  try {
    const app = await getApp();
    return app(req, res);
  } catch (err) {
    console.error('[Vercel Handler Error]', err);
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({
      success: false,
      message: err?.message || 'Internal server error',
    }));
  }
}

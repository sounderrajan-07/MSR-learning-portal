import { connectDB } from './config/db.js';
import { createApp } from './app.js';
import { seedDatabase } from './seeders/seed.js';
import { User } from './models/index.js';

let appPromise = null;

async function getApp() {
  if (!appPromise) {
    appPromise = (async () => {
      await connectDB();
      const existingUsers = await User.countDocuments();
      if (existingUsers === 0) {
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

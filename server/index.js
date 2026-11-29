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
    })();
  }
  return appPromise;
}

export default async function handler(req, res) {
  const app = await getApp();
  return app(req, res);
}

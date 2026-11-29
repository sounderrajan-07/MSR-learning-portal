import { connectDB } from '../server/config/db.js';
import { createApp } from '../server/app.js';
import { seedDatabase } from '../server/seeders/seed.js';
import { User } from '../server/models/index.js';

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

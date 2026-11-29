import { connectDB } from '../server/config/db.js';
import { createApp } from '../server/app.js';
import { seedDatabase } from '../server/seeders/seed.js';

let appPromise = null;

async function getApp() {
  if (!appPromise) {
    appPromise = (async () => {
      const { isMemory } = await connectDB();
      if (isMemory) {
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

import { connectDB } from './config/db.js';
import { createApp } from './app.js';
import { seedDatabase } from './seeders/seed.js';
import { User } from './models/index.js';

let dbReadyPromise = null;

async function ensureDb() {
  if (!dbReadyPromise) {
    dbReadyPromise = (async () => {
      await connectDB();
      const existingUsers = await User.countDocuments();
      if (existingUsers === 0) {
        await seedDatabase({ silent: true });
      }
    })().catch((err) => {
      dbReadyPromise = null;
      throw err;
    });
  }
  return dbReadyPromise;
}

const app = createApp({ ensureDb });

export default app;

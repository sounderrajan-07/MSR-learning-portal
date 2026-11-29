import { env } from './config/env.js';
import { connectDB } from './config/db.js';
import { createApp } from './app.js';
import { seedDatabase } from './seeders/seed.js';
import { startStreakJobs } from './jobs/streak.job.js';
import { User } from './models/index.js';

async function bootstrap() {
  await connectDB();

  // Auto-seed Neon PostgreSQL if database is fresh (no users yet)
  const existingUsers = await User.countDocuments();
  if (existingUsers === 0) {
    await seedDatabase({ silent: false });
  }

  const app = createApp();
  startStreakJobs();
  app.listen(env.port, () => {
    console.log(`[SERVER] MSR Learning Portal API listening on http://localhost:${env.port}`);
  });
}

bootstrap().catch((err) => {
  console.error('[BOOT ERROR]', err);
  process.exit(1);
});

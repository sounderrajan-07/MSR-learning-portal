import { env } from './config/env.js';
import { connectDB } from './config/db.js';
import { createApp } from './app.js';
import { seedDatabase } from './seeders/seed.js';
import { startStreakJobs } from './jobs/streak.job.js';

async function bootstrap() {
  const { isMemory } = await connectDB();

  // In-memory DB starts empty on each boot, so seed automatically
  if (isMemory) {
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

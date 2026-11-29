import { prisma } from './prisma.js';
import { env } from './env.js';

/**
 * Connects to Neon PostgreSQL via Prisma using DATABASE_URL.
 * @returns {Promise<{ isMemory: boolean, uri: string }>}
 */
export async function connectDB() {
  if (!env.databaseUrl && !process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not defined. Please set your Neon PostgreSQL URL in .env or Vercel Environment Variables.');
  }
  await prisma.$connect();
  console.log('[DB] Connected to Neon PostgreSQL (Prisma)');
  return { isMemory: false, uri: env.databaseUrl || process.env.DATABASE_URL };
}

export async function disconnectDB() {
  await prisma.$disconnect();
}

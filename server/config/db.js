import mongoose from 'mongoose';
import { env } from './env.js';

let memoryServer = null;

/**
 * Connects to MongoDB via MONGO_URI or falls back to mongodb-memory-server in development.
 * @returns {Promise<{ isMemory: boolean, uri: string }>}
 */
export async function connectDB() {
  mongoose.set('strictQuery', true);

  let uri = env.mongoUri;
  let isMemory = false;

  if (!uri && env.useInMemoryDb) {
    const { MongoMemoryServer } = await import('mongodb-memory-server');
    memoryServer = await MongoMemoryServer.create({
      instance: { launchTimeout: 60000 },
    });
    uri = memoryServer.getUri();
    isMemory = true;
    console.log(`[DB] Started in-memory MongoDB at ${uri}`);
  }

  if (!uri) {
    throw new Error('MONGO_URI is not defined and USE_IN_MEMORY_DB is disabled.');
  }

  await mongoose.connect(uri);
  console.log(`[DB] Connected to MongoDB (${isMemory ? 'in-memory' : 'external'})`);
  return { isMemory, uri };
}

export async function disconnectDB() {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
}

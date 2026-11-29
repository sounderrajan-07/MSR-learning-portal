import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load root .env
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 5000,
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  timezone: process.env.SERVER_TIMEZONE || 'Asia/Kolkata',
  databaseUrl: process.env.DATABASE_URL || '',
  mongoUri: process.env.MONGO_URI || '',
  useInMemoryDb: process.env.USE_IN_MEMORY_DB === 'true',
  jwtAccessSecret: process.env.JWT_ACCESS_SECRET || 'msr_dev_access_secret_fallback_key_32_chars',
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET || 'msr_dev_refresh_secret_fallback_key_32_chars',
  jwtAccessExpiresIn: process.env.JWT_ACCESS_EXPIRES_IN || '15m',
  jwtRefreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
  smtpHost: process.env.SMTP_HOST || '',
  smtpPort: Number(process.env.SMTP_PORT) || 587,
  smtpUser: process.env.SMTP_USER || '',
  smtpPass: process.env.SMTP_PASS || '',
  emailFrom: process.env.EMAIL_FROM || 'MSR Learning Portal <no-reply@msrlearning.com>',
  paymentMode: process.env.PAYMENT_MODE || 'mock',
  uploadProvider: process.env.UPLOAD_PROVIDER || 'local',
};

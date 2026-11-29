import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import compression from 'compression';
import { env } from './config/env.js';
import { globalLimiter } from './middleware/rateLimit.middleware.js';
import { notFoundHandler, errorHandler } from './middleware/error.middleware.js';
import authRoutes from './routes/auth.routes.js';
import courseRoutes from './routes/course.routes.js';
import adminRoutes from './routes/admin.routes.js';
import publicRoutes from './routes/public.routes.js';
import studentRoutes from './routes/student.routes.js';
import problemRoutes from './routes/problem.routes.js';
import assignmentRoutes from './routes/assignment.routes.js';
import gamificationRoutes from './routes/gamification.routes.js';
import revenueRoutes from './routes/revenue.routes.js';
import communityRoutes from './routes/community.routes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: (origin, cb) => {
        if (!origin || origin === env.clientUrl || origin.endsWith('.vercel.app') || origin.startsWith('http://localhost:')) {
          return cb(null, true);
        }
        return cb(null, env.clientUrl);
      },
      credentials: true,
    })
  );
  app.use(globalLimiter);
  app.use(compression());
  app.use(express.json({ limit: '2mb' }));
  app.use(express.urlencoded({ extended: true }));
  app.use(cookieParser());
  if (env.nodeEnv !== 'test') {
    app.use(morgan('dev'));
  }

  app.get('/api/v1/health', (_req, res) => {
    res.status(200).json({
      success: true,
      message: 'MSR Learning Portal API is healthy',
      timestamp: new Date().toISOString(),
      timezone: env.timezone,
    });
  });

  const uploadsDir = process.env.VERCEL
    ? '/tmp/msr-uploads'
    : path.resolve(__dirname, './uploads');
  app.use('/uploads', express.static(uploadsDir));

  const curriculumDir = path.resolve(__dirname, '../curriculum');
  if (!process.env.VERCEL) {
    app.use('/curriculum', express.static(curriculumDir));
    app.use('/api/v1/curriculum', express.static(curriculumDir));
  }

  app.use('/api/v1/public', publicRoutes);
  app.use('/api/v1/auth', authRoutes);
  app.use('/api/v1/courses', courseRoutes);
  app.use('/api/v1/student', studentRoutes);
  app.use('/api/v1', problemRoutes);
  app.use('/api/v1', assignmentRoutes);
  app.use('/api/v1', gamificationRoutes);
  app.use('/api/v1', revenueRoutes);
  app.use('/api/v1', communityRoutes);
  app.use('/api/v1/admin', adminRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

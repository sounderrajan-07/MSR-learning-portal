import { Router } from 'express';
import { z } from 'zod';
import {
  getDashboard,
  updateProfile,
  getNotifications,
  markNotificationRead,
  markAllNotificationsRead,
} from '../controllers/student.controller.js';
import { protect } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';

const router = Router();

const updateProfileSchema = z.object({
  name: z.string().min(2).max(100).optional(),
  avatar: z.string().optional(),
  phone: z.string().max(30).optional(),
  bio: z.string().max(500).optional(),
  college: z.string().max(150).optional(),
  skills: z.array(z.string()).optional(),
  socialLinks: z
    .object({
      github: z.string().optional(),
      linkedin: z.string().optional(),
      portfolio: z.string().optional(),
    })
    .optional(),
  leaderboardOptIn: z.boolean().optional(),
  dailyGoalMinutes: z.number().min(10).max(600).optional(),
  notificationPreferences: z
    .object({
      emailReminders: z.boolean().optional(),
      streakWarnings: z.boolean().optional(),
      announcements: z.boolean().optional(),
      gradingUpdates: z.boolean().optional(),
    })
    .optional(),
});

router.use(protect);

router.get('/dashboard', getDashboard);
router.put('/profile', validate(updateProfileSchema), updateProfile);
router.get('/notifications', getNotifications);
router.patch('/notifications/read-all', markAllNotificationsRead);
router.patch('/notifications/:id/read', markNotificationRead);

export default router;

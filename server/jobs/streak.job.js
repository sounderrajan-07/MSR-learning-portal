import cron from 'node-cron';
import { Streak, Notification } from '../models/index.js';
import { getTodayIST, processMidnightStreaks } from '../services/streak.service.js';

export function startStreakJobs() {
  // Midnight IST: reset broken streaks or apply freezes
  cron.schedule(
    '0 0 * * *',
    async () => {
      try {
        const res = await processMidnightStreaks();
        console.log('[CRON] Midnight IST streak check:', res);
      } catch (err) {
        console.error('[CRON] Midnight streak error:', err);
      }
    },
    { timezone: 'Asia/Kolkata' }
  );

  // 7:00 PM IST: remind active streakers who haven't studied today
  cron.schedule(
    '0 19 * * *',
    async () => {
      try {
        const today = getTodayIST();
        const atRisk = await Streak.find({
          currentStreak: { $gt: 0 },
          lastActiveDate: { $ne: today },
        }).lean();

        for (const s of atRisk) {
          await Notification.create({
            user: s.student,
            title: 'Keep Your Streak Alive!',
            message: `Complete 1 lesson or practice problem before midnight IST to keep your ${s.currentStreak}-day streak!`,
            type: 'streak',
            link: '/student/dashboard',
          });
        }
      } catch (err) {
        console.error('[CRON] Evening reminder error:', err);
      }
    },
    { timezone: 'Asia/Kolkata' }
  );
}

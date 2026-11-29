import { Streak, Badge, User, Notification } from '../models/index.js';

export function getTodayIST(date = new Date()) {
  return date.toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
}

export function getYesterdayIST() {
  const d = new Date(Date.now() - 24 * 60 * 60 * 1000);
  return getTodayIST(d);
}

const MILESTONE_REWARDS = {
  3: { badgeCode: 'STREAK_3', xp: 50, title: '3-Day Streak Milestone!' },
  7: { badgeCode: 'STREAK_7', xp: 150, title: '7-Day Streak Milestone!' },
  30: { badgeCode: 'STREAK_30', xp: 500, title: '30-Day Streak Milestone!' },
  60: { badgeCode: null, xp: 800, title: '60-Day Streak Milestone!' },
  100: { badgeCode: null, xp: 1500, title: '100-Day Streak Legend!' },
};

/**
 * Records a qualifying activity for today (Asia/Kolkata) and checks milestone rewards.
 */
export async function recordStreakActivity(studentId, minutesStudied = 20) {
  const today = getTodayIST();
  let streak = await Streak.findOne({ student: studentId });
  if (!streak) {
    streak = await Streak.create({ student: studentId });
  }

  const existingDay = streak.activityHistory.find((h) => h.date === today);
  if (existingDay) {
    existingDay.count += 1;
    existingDay.minutesStudied += minutesStudied;
    await streak.save();
    return { streak, milestoneReached: null };
  }

  const yesterday = getYesterdayIST();
  if (streak.lastActiveDate === yesterday || !streak.lastActiveDate) {
    streak.currentStreak += 1;
  } else if (streak.lastActiveDate !== today) {
    streak.currentStreak = 1;
  }

  streak.longestStreak = Math.max(streak.longestStreak, streak.currentStreak);
  streak.lastActiveDate = today;
  streak.activityHistory.push({ date: today, count: 1, minutesStudied });
  await streak.save();

  const milestone = MILESTONE_REWARDS[streak.currentStreak] || null;
  if (milestone) {
    await User.findByIdAndUpdate(studentId, { $inc: { xp: milestone.xp } });
    if (milestone.badgeCode) {
      await Badge.findOneAndUpdate(
        { code: milestone.badgeCode, 'earnedBy.student': { $ne: studentId } },
        { $push: { earnedBy: { student: studentId } } }
      );
    }
    await Notification.create({
      user: studentId,
      title: milestone.title,
      message: `Amazing consistency! You earned +${milestone.xp} bonus XP.`,
      type: 'streak',
      link: '/student/achievements',
    });
  }

  return { streak, milestoneReached: milestone };
}

/**
 * Runs at midnight IST to reset broken streaks or consume an available streak freeze.
 */
export async function processMidnightStreaks() {
  const yesterday = getYesterdayIST();
  const streaks = await Streak.find({ currentStreak: { $gt: 0 } });

  let resetCount = 0;
  let freezeUsedCount = 0;

  for (const s of streaks) {
    if (s.lastActiveDate && s.lastActiveDate < yesterday) {
      if (s.freezesAvailable > 0) {
        s.freezesAvailable -= 1;
        s.freezesUsedDates.push(yesterday);
        s.lastActiveDate = yesterday;
        await s.save();
        freezeUsedCount += 1;
        await Notification.create({
          user: s.student,
          title: 'Streak Freeze Applied',
          message: `We used 1 streak freeze to protect your ${s.currentStreak}-day streak!`,
          type: 'streak',
        });
      } else {
        s.currentStreak = 0;
        await s.save();
        resetCount += 1;
      }
    }
  }

  return { resetCount, freezeUsedCount };
}

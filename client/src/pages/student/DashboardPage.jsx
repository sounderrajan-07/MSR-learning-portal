import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  PlayCircle,
  Trophy,
  Award,
  Calendar,
  Megaphone,
  BookOpen,
  Zap,
  AlertCircle,
  X,
  Video,
  ExternalLink,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  AreaChart,
  Area,
  CartesianGrid,
} from 'recharts';
import { api } from '../../services/api';
import { useAuthStore } from '../../store/authStore';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Skeleton } from '../../components/ui/Skeleton';
import { ProgressRing } from '../../components/ui/ProgressRing';
import { LottieAnimation } from '../../components/ui/LottieAnimation';

function getTimeGreeting() {
  const hr = new Date().getHours();
  if (hr < 12) return 'Good morning';
  if (hr < 17) return 'Good afternoon';
  return 'Good evening';
}

const WEEK_DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export default function DashboardPage() {
  const { user } = useAuthStore();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [badgeModal, setBadgeModal] = useState(null);
  const [liveBatches, setLiveBatches] = useState([]);

  useEffect(() => {
    api
      .get('/student/dashboard')
      .then((res) => setData(res.data.data))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load dashboard'))
      .finally(() => setLoading(false));
    api
      .get('/student/live-classes')
      .then((res) => setLiveBatches(res.data.data.batches || []))
      .catch(() => {});
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-44 w-full" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Skeleton className="h-40" />
          <Skeleton className="h-40" />
          <Skeleton className="h-40" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <Card className="p-6 flex items-center gap-3 text-rose-600">
        <AlertCircle className="w-5 h-5" />
        <span className="text-sm font-medium">{error}</span>
      </Card>
    );
  }

  const firstCourse = data?.courseCards?.[0];
  const xpProgress = ((user?.xp || 0) % 200) / 2;
  const streakLen = data?.streak?.currentStreak || 0;
  const flameScale = Math.min(1.25, 0.9 + streakLen * 0.04);

  const openBadgeCelebration = (badge) => {
    setBadgeModal(badge);
    confetti({ particleCount: 70, spread: 60, origin: { y: 0.65 } });
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner with Rocket Lottie & Time Greeting */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-800 via-blue-700 to-sky-600 text-white p-6 sm:p-8 shadow-xl shadow-blue-800/20 flex flex-col md:flex-row md:items-center justify-between gap-6"
      >
        <div className="flex items-center gap-5">
          <LottieAnimation name="rocket" hideOnXs className="w-24 h-24 shrink-0 bg-white/10 rounded-2xl p-2" />
          <div className="space-y-2 max-w-xl">
            <Badge tone="blue" className="bg-white/15 text-white border-white/25">
              Level {user?.level || 1} · {user?.xp || 0} XP
            </Badge>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {getTimeGreeting()}, {user?.name?.split(' ')[0]}!
            </h1>
            <p className="text-blue-100 text-xs sm:text-sm">
              Consistency compounds. Complete one lesson or coding challenge today.
            </p>
            <div className="pt-1 max-w-xs">
              <div className="h-2 rounded-full bg-white/20 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${xpProgress}%` }}
                  transition={{ duration: 0.7 }}
                  className="h-full bg-emerald-400 rounded-full"
                />
              </div>
            </div>
          </div>
        </div>

        {firstCourse ? (
          <Link to={`/student/courses/${firstCourse.course._id}`}>
            <Button variant="secondary" size="lg" className="shrink-0 shadow-lg w-full md:w-auto">
              <PlayCircle className="w-5 h-5" />
              Continue Learning
            </Button>
          </Link>
        ) : (
          <Link to="/student/courses">
            <Button variant="secondary" size="lg">Browse My Courses</Button>
          </Link>
        )}
      </motion.div>

      {/* Top KPI Row (Swipeable snap-cards on mobile, 3-col grid on md+) */}
      <div className="flex md:grid md:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory pb-2 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
        <div className="min-w-[82vw] sm:min-w-[60vw] md:min-w-0 snap-center">
          <Card hover className="p-6 flex items-center justify-between h-full">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Daily Learning Streak</p>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-3xl font-extrabold text-slate-900 dark:text-white">{streakLen}</span>
              <span className="text-sm text-slate-500">days</span>
            </div>
            <div className="flex gap-1.5 mt-3">
              {WEEK_DAYS.map((d, i) => (
                <span
                  key={i}
                  className={`w-6 h-6 rounded-lg text-[10px] font-bold flex items-center justify-center ${
                    i < streakLen % 7 || streakLen >= 7
                      ? 'bg-amber-500 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                  }`}
                >
                  {d}
                </span>
              ))}
            </div>
          </div>
          <div style={{ transform: `scale(${flameScale})` }} className="transition-transform">
            <LottieAnimation name="streak-fire" className="w-16 h-16" />
          </div>
        </Card>
        </div>

        <div className="min-w-[82vw] sm:min-w-[60vw] md:min-w-0 snap-center">
        <Card hover className="p-6 flex items-center justify-between h-full">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Overall Course Progress</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
              {data?.courseCards?.length || 0} Active Courses
            </p>
            <p className="text-xs text-slate-500 mt-2">Daily Goal: {user?.dailyGoalMinutes || 60} mins</p>
          </div>
          <ProgressRing percent={data?.overallProgress || 0} size={80} />
        </Card>
        </div>

        <div className="min-w-[82vw] sm:min-w-[60vw] md:min-w-0 snap-center">
        <Card hover className="p-6 flex items-center justify-between h-full">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">XP & Badges</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{user?.xp || 0} XP</p>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {data?.earnedBadges?.length ? (
                data.earnedBadges.slice(0, 2).map((b) => (
                  <button
                    key={b._id}
                    onClick={() => openBadgeCelebration(b)}
                    className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[11px] font-semibold border border-amber-200 hover:bg-amber-100"
                  >
                    🏆 {b.name}
                  </button>
                ))
              ) : (
                <span className="text-xs text-slate-500">0 Badges · {data?.certificates?.length || 0} Certs</span>
              )}
            </div>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-400 flex items-center justify-center">
            <Zap className="w-7 h-7" />
          </div>
        </Card>
        </div>
      </div>

      {/* Enrolled Courses */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-blue-600" /> My Enrolled Courses
          </h2>
          <Link to="/student/courses" className="text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline">
            View all →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {(data?.courseCards || []).map((item) => (
            <Card key={item.enrollmentId} hover className="p-5 flex items-center gap-5">
              <ProgressRing percent={item.completionPercent} size={72} />
              <div className="flex-1 min-w-0">
                <Badge tone="blue" className="mb-1">{item.course.level}</Badge>
                <h3 className="font-semibold text-slate-900 dark:text-white truncate">{item.course.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {item.completedCount}/{item.totalLessons} lessons completed
                  {item.nextLesson ? ` · Next: Day ${item.nextLesson.dayNumber}` : ''}
                </p>
                <Link
                  to={`/student/courses/${item.course._id}`}
                  className="inline-block mt-2.5 text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline"
                >
                  Open Interactive Pathway →
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="font-semibold text-sm text-slate-900 dark:text-white mb-4">Weekly Study Time (Minutes)</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data?.weeklyStudyChart || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="minutes" fill="#2563EB" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold text-sm text-slate-900 dark:text-white mb-4">Problems Solved Trend</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data?.weeklyStudyChart || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Area type="monotone" dataKey="problems" stroke="#1D4ED8" fill="#DBEAFE" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-6">
          <h3 className="font-semibold text-sm text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-blue-600" /> Upcoming Deadlines
          </h3>
          <div className="space-y-3">
            {(data?.deadlines || []).map((d) => (
              <div key={d._id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-slate-800 dark:text-slate-100 truncate">{d.title}</span>
                  <Badge tone={d.submissionStatus === 'graded' ? 'green' : 'amber'}>{d.submissionStatus}</Badge>
                </div>
                <p className="text-slate-500 mt-1">
                  {d.course?.title} · Due {new Date(d.dueDate).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold text-sm text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <Megaphone className="w-4 h-4 text-blue-600" /> Announcements & Live Classes
          </h3>
          {liveBatches.length > 0 && (
            <div className="mb-3 space-y-2">
              {liveBatches.map((b) => (
                <div key={b._id} className="p-3 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 text-xs flex items-center justify-between gap-2">
                  <div>
                    <p className="font-bold text-emerald-900 dark:text-emerald-200 flex items-center gap-1">
                      <Video className="w-3.5 h-3.5" /> {b.name} ({b.course?.title})
                    </p>
                    <p className="text-slate-500">{b.scheduleText}</p>
                  </div>
                  {b.liveClassLink && (
                    <a href={b.liveClassLink} target="_blank" rel="noreferrer" className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-semibold inline-flex items-center gap-1 shrink-0">
                      Join <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
          <div className="space-y-3">
            {(data?.announcements || []).map((a) => (
              <div key={a._id} className="p-3 rounded-xl bg-blue-50/60 dark:bg-slate-800/70 text-xs">
                <p className="font-semibold text-slate-900 dark:text-white">{a.title}</p>
                <p className="text-slate-600 dark:text-slate-400 mt-1">{a.content}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold text-sm text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <Trophy className="w-4 h-4 text-amber-500" /> Cohort Leaderboard
          </h3>
          <div className="space-y-2.5">
            {(data?.leaderboard || []).map((entry, idx) => (
              <div
                key={entry._id}
                className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <span className="font-medium text-slate-800 dark:text-slate-100">{entry.name}</span>
                </div>
                <span className="font-semibold text-blue-700 dark:text-blue-400">{entry.xp} XP</span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2 text-xs text-slate-500">
            <Award className="w-4 h-4 text-blue-600" />
            <span>Opt-in controlled in Profile settings</span>
          </div>
        </Card>
      </div>

      {/* Badge Unlock Modal */}
      <AnimatePresence>
        {badgeModal && (
          <div
            className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setBadgeModal(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm"
            >
              <Card className="p-6 text-center space-y-3 relative">
                <button onClick={() => setBadgeModal(null)} className="absolute right-4 top-4 p-1 text-slate-400">
                  <X className="w-4 h-4" />
                </button>
                <LottieAnimation name="trophy" className="w-28 h-28 mx-auto" />
                <Badge tone="amber">Badge Unlocked!</Badge>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{badgeModal.name}</h3>
                <p className="text-xs text-slate-500">{badgeModal.description}</p>
                <Button size="sm" onClick={() => setBadgeModal(null)} className="w-full">Awesome!</Button>
              </Card>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

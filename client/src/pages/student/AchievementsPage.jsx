import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Award, Download, ExternalLink, Flame, Shield, Snowflake, Trophy, Zap } from 'lucide-react';
import { api } from '../../services/api';
import { useAuthStore } from '../../store/authStore';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Skeleton } from '../../components/ui/Skeleton';

function buildLast84Days(activityHistory = []) {
  const map = new Map(activityHistory.map((h) => [h.date, h.count]));
  const cells = [];
  for (let i = 83; i >= 0; i--) {
    const d = new Date(Date.now() - i * 24 * 60 * 60 * 1000);
    const key = d.toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
    cells.push({ date: key, count: map.get(key) || 0 });
  }
  return cells;
}

export default function AchievementsPage() {
  const fetchMe = useAuthStore((s) => s.fetchMe);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [freezeMsg, setFreezeMsg] = useState('');

  const load = () => api.get('/gamification/summary').then((res) => setData(res.data.data));

  useEffect(() => {
    load().finally(() => setLoading(false));
  }, []);

  const handleBuyFreeze = async () => {
    setFreezeMsg('');
    try {
      const res = await api.post('/gamification/buy-freeze');
      setFreezeMsg(res.data.message);
      await load();
      await fetchMe();
    } catch (err) {
      setFreezeMsg(err.response?.data?.message || 'Unable to purchase freeze');
    }
  };

  if (loading) return <Skeleton className="h-96 w-full" />;

  const cells = buildLast84Days(data?.streak?.activityHistory || []);
  const xpInLevel = (data?.xp || 0) % 200;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
        <Trophy className="w-6 h-6 text-amber-500" /> Streaks, Badges & Certificates
      </h1>

      {/* Top Row: Streak + Freeze + XP */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500">Current / Longest Streak</p>
            <p className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
              {data?.streak?.currentStreak || 0}d{' '}
              <span className="text-sm font-normal text-slate-400">/ {data?.streak?.longestStreak || 0}d</span>
            </p>
            <p className="text-xs text-slate-500 mt-2">Timezone: Asia/Kolkata (IST)</p>
          </div>
          <motion.div
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-14 h-14 rounded-2xl bg-amber-50 dark:bg-amber-950/40 text-amber-500 flex items-center justify-center"
          >
            <Flame className="w-8 h-8 fill-amber-500/30" />
          </motion.div>
        </Card>

        <Card className="p-6 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500">Streak Freezes</p>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">
                {data?.streak?.freezesAvailable ?? 0} Available
              </p>
            </div>
            <Snowflake className="w-8 h-8 text-blue-500" />
          </div>
          <Button size="sm" variant="secondary" onClick={handleBuyFreeze} className="w-full">
            Buy 1 Freeze (150 XP)
          </Button>
          {freezeMsg && <p className="text-xs text-blue-700 dark:text-blue-400">{freezeMsg}</p>}
        </Card>

        <Card className="p-6 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500">Level {data?.level || 1}</p>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{data?.xp || 0} XP</p>
            </div>
            <Zap className="w-8 h-8 text-blue-600" />
          </div>
          <div className="w-full h-2.5 rounded-full bg-blue-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-blue-600 rounded-full transition-all"
              style={{ width: `${Math.round((xpInLevel / 200) * 100)}%` }}
            />
          </div>
          <p className="text-xs text-slate-500">{200 - xpInLevel} XP to Level {(data?.level || 1) + 1}</p>
        </Card>
      </div>

      {/* 12-Week Activity Heatmap */}
      <Card className="p-6">
        <h2 className="font-semibold text-sm text-slate-900 dark:text-white mb-4">12-Week Activity Heatmap</h2>
        <div className="grid grid-flow-col grid-rows-7 gap-1.5 w-fit max-w-full overflow-x-auto">
          {cells.map((c) => {
            const color =
              c.count === 0
                ? 'bg-slate-100 dark:bg-slate-800'
                : c.count === 1
                ? 'bg-blue-300 dark:bg-blue-800'
                : 'bg-blue-600 dark:bg-blue-500';
            return <div key={c.date} title={`${c.date}: ${c.count} activities`} className={`w-4 h-4 rounded-sm ${color}`} />;
          })}
        </div>
      </Card>

      {/* Badges */}
      <Card className="p-6">
        <h2 className="font-semibold text-sm text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <Shield className="w-4 h-4 text-blue-600" /> Badges
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {(data?.badges || []).map((b) => (
            <div
              key={b._id}
              className={`p-4 rounded-2xl border ${
                b.earned
                  ? 'bg-blue-50/70 border-blue-200 dark:bg-blue-950/30 dark:border-blue-800'
                  : 'opacity-55 border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-slate-900 dark:text-white">{b.name}</span>
                <Badge tone={b.earned ? 'green' : 'slate'}>{b.earned ? 'Earned' : `+${b.xpBonus} XP`}</Badge>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">{b.description}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Certificates */}
      <Card className="p-6">
        <h2 className="font-semibold text-sm text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <Award className="w-4 h-4 text-blue-600" /> Verified Certificates
        </h2>
        {data?.certificates?.length === 0 ? (
          <p className="text-xs text-slate-500">
            Complete 100% of a course’s daily lessons to unlock your verified PDF certificate.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {data.certificates.map((cert) => (
              <div
                key={cert._id}
                className="p-6 rounded-2xl border-2 border-blue-200 dark:border-blue-800 bg-gradient-to-br from-blue-50/70 via-white to-sky-50/70 dark:from-slate-900 dark:to-slate-800 shadow-md space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-blue-700 dark:text-blue-400">
                    MSR Learning Portal · Verified
                  </span>
                  <Award className="w-6 h-6 text-amber-500" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Certificate of Completion</p>
                  <p className="font-extrabold text-lg text-slate-900 dark:text-white mt-0.5">{cert.course?.title}</p>
                  <p className="text-xs text-slate-500 mt-1">ID: {cert.verificationId}</p>
                </div>
                <div className="flex items-center gap-2 pt-2 border-t border-blue-100 dark:border-slate-700">
                  <Link to={`/verify/${cert.verificationId}`} className="flex-1">
                    <Button variant="outline" size="sm" className="w-full">
                      <ExternalLink className="w-3.5 h-3.5" /> Verify
                    </Button>
                  </Link>
                  <a href={`/api/v1/certificates/${cert.verificationId}/pdf`} target="_blank" rel="noreferrer" className="flex-1">
                    <Button size="sm" className="w-full">
                      <Download className="w-3.5 h-3.5" /> Download PDF
                    </Button>
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Save, KeyRound, Camera, Award, BookOpen, Shield, User, Download, ExternalLink } from 'lucide-react';
import { api } from '../../services/api';
import { useAuthStore } from '../../store/authStore';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';

export default function ProfilePage() {
  const { user, fetchMe } = useAuthStore();
  const [tab, setTab] = useState('personal'); // personal | courses | security
  const [summary, setSummary] = useState({ badges: [], certificates: [], streak: null });
  const [enrolled, setEnrolled] = useState([]);

  const [form, setForm] = useState({
    name: user?.name || '',
    avatar: user?.avatar || '',
    phone: user?.phone || '',
    bio: user?.bio || '',
    college: user?.college || '',
    skillsText: (user?.skills || []).join(', '),
    github: user?.socialLinks?.github || '',
    linkedin: user?.socialLinks?.linkedin || '',
    portfolio: user?.socialLinks?.portfolio || '',
    dailyGoalMinutes: user?.dailyGoalMinutes || 60,
    leaderboardOptIn: user?.leaderboardOptIn ?? true,
    emailReminders: user?.notificationPreferences?.emailReminders ?? true,
    streakWarnings: user?.notificationPreferences?.streakWarnings ?? true,
  });

  const [saving, setSaving] = useState(false);
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '' });

  useEffect(() => {
    if (user?.role !== 'admin') {
      api.get('/gamification/summary').then((r) => setSummary(r.data.data)).catch(() => {});
      api.get('/courses/my-courses').then((r) => setEnrolled(r.data.data.enrolled || [])).catch(() => {});
    }
  }, [user?.role]);

  const handleAvatarPreview = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setForm((f) => ({ ...f, avatar: String(reader.result || '') }));
    reader.readAsDataURL(file);
  };

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put('/student/profile', {
        name: form.name,
        avatar: form.avatar,
        phone: form.phone,
        bio: form.bio,
        college: form.college,
        skills: form.skillsText.split(',').map((s) => s.trim()).filter(Boolean),
        socialLinks: { github: form.github, linkedin: form.linkedin, portfolio: form.portfolio },
        dailyGoalMinutes: Number(form.dailyGoalMinutes),
        leaderboardOptIn: form.leaderboardOptIn,
        notificationPreferences: {
          emailReminders: form.emailReminders,
          streakWarnings: form.streakWarnings,
          announcements: true,
          gradingUpdates: true,
        },
      });
      await fetchMe();
      toast.success('Profile updated!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/change-password', passwords);
      toast.success(res.data.message);
      setPasswords({ currentPassword: '', newPassword: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Password update failed');
    }
  };

  const skillsList = form.skillsText.split(',').map((s) => s.trim()).filter(Boolean);
  const earnedBadges = (summary.badges || []).filter((b) => b.earned);

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Cover Banner + Avatar */}
      <Card className="overflow-hidden">
        <div className="h-32 sm:h-40 bg-gradient-to-r from-blue-800 via-blue-600 to-sky-400 relative" />
        <div className="px-6 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-12 relative z-10">
          <div className="flex items-end gap-4">
            <label className="relative group cursor-pointer">
              <div className="w-24 h-24 rounded-2xl border-4 border-white dark:border-slate-900 bg-blue-700 text-white text-2xl font-extrabold flex items-center justify-center overflow-hidden shadow-lg">
                {form.avatar ? (
                  <img src={form.avatar} alt={form.name} className="w-full h-full object-cover" />
                ) : (
                  user?.name?.[0]?.toUpperCase() || 'U'
                )}
              </div>
              <div className="absolute inset-0 rounded-2xl bg-slate-900/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                <Camera className="w-5 h-5" />
              </div>
              <input type="file" accept="image/*" className="hidden" onChange={handleAvatarPreview} />
            </label>
            <div className="pb-1">
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">{user?.name}</h1>
              <p className="text-xs text-slate-500">{user?.email} · <span className="uppercase font-semibold">{user?.role}</span></p>
            </div>
          </div>
          {user?.role !== 'admin' && (
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="blue">Level {user?.level || 1}</Badge>
              <Badge tone="green">{user?.xp || 0} XP</Badge>
              <Badge tone="amber">{summary.streak?.currentStreak || 0}d Streak</Badge>
              <Link to={`/u/${user?.id}`} className="text-xs font-semibold text-blue-700 hover:underline ml-1">
                Public Portfolio →
              </Link>
            </div>
          )}
        </div>
      </Card>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'personal', label: 'Personal Info', icon: User },
          ...(user?.role !== 'admin' ? [{ id: 'courses', label: 'Courses, Badges & Certs', icon: Award }] : []),
          { id: 'security', label: 'Security & Preferences', icon: Shield },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              tab === t.id
                ? 'bg-blue-700 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            <t.icon className="w-3.5 h-3.5" /> {t.label}
          </button>
        ))}
      </div>

      {tab === 'personal' && (
        <Card className="p-6">
          <form onSubmit={handleProfileSave} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Full Name</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Phone</label>
                <input
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">College / Organization</label>
                <input
                  value={form.college}
                  onChange={(e) => setForm({ ...form, college: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Daily Study Goal (mins)</label>
                <input
                  type="number"
                  min={10}
                  max={600}
                  value={form.dailyGoalMinutes}
                  onChange={(e) => setForm({ ...form, dailyGoalMinutes: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Bio</label>
              <textarea
                rows={3}
                value={form.bio}
                onChange={(e) => setForm({ ...form, bio: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Skills (comma-separated)</label>
              <input
                value={form.skillsText}
                onChange={(e) => setForm({ ...form, skillsText: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm mb-2"
              />
              <div className="flex flex-wrap gap-1.5">
                {skillsList.map((s, idx) => (
                  <Badge key={idx} tone="blue">{s}</Badge>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <input
                placeholder="GitHub URL"
                value={form.github}
                onChange={(e) => setForm({ ...form, github: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              />
              <input
                placeholder="LinkedIn URL"
                value={form.linkedin}
                onChange={(e) => setForm({ ...form, linkedin: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              />
              <input
                placeholder="Portfolio URL"
                value={form.portfolio}
                onChange={(e) => setForm({ ...form, portfolio: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              />
            </div>

            <Button type="submit" loading={saving}>
              <Save className="w-4 h-4" /> Save Profile
            </Button>
          </form>
        </Card>
      )}

      {tab === 'courses' && (
        <div className="space-y-6">
          <Card className="p-6 space-y-3">
            <h2 className="font-bold text-sm flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-blue-600" /> Enrolled Courses ({enrolled.length})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {enrolled.map((e) => (
                <Link key={e._id} to={`/student/courses/${e.course._id}`} className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-blue-400">
                  <p className="font-semibold text-sm">{e.course.title}</p>
                  <p className="text-xs text-slate-500 mt-1">{e.completionPercent}% completed</p>
                </Link>
              ))}
            </div>
          </Card>

          <Card className="p-6 space-y-3">
            <h2 className="font-bold text-sm">Earned Badges ({earnedBadges.length})</h2>
            {earnedBadges.length === 0 ? (
              <p className="text-xs text-slate-500">Complete lessons and maintain streaks to unlock badges.</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {earnedBadges.map((b) => (
                  <Badge key={b._id} tone="amber">🏆 {b.name}</Badge>
                ))}
              </div>
            )}
          </Card>

          <Card className="p-6 space-y-3">
            <h2 className="font-bold text-sm">Certificates ({summary.certificates?.length || 0})</h2>
            {(summary.certificates || []).map((cert) => (
              <div key={cert._id} className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
                <div>
                  <p className="font-bold">{cert.course?.title}</p>
                  <p className="text-slate-500">ID: {cert.verificationId}</p>
                </div>
                <div className="flex gap-2">
                  <Link to={`/verify/${cert.verificationId}`}><Button variant="outline" size="sm"><ExternalLink className="w-3.5 h-3.5" /></Button></Link>
                  <a href={`/api/v1/certificates/${cert.verificationId}/pdf`} target="_blank" rel="noreferrer">
                    <Button size="sm"><Download className="w-3.5 h-3.5" /> PDF</Button>
                  </a>
                </div>
              </div>
            ))}
          </Card>
        </div>
      )}

      {tab === 'security' && (
        <div className="space-y-6">
          <Card className="p-6 space-y-4">
            <h2 className="font-semibold text-base">Notification & Leaderboard Preferences</h2>
            <div className="flex flex-col gap-3 text-sm">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.leaderboardOptIn}
                  onChange={(e) => setForm({ ...form, leaderboardOptIn: e.target.checked })}
                />
                Show me on cohort leaderboard
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.streakWarnings}
                  onChange={(e) => setForm({ ...form, streakWarnings: e.target.checked })}
                />
                Evening streak reminders (7:00 PM IST)
              </label>
            </div>
            <Button onClick={handleProfileSave} loading={saving} size="sm">Save Preferences</Button>
          </Card>

          <Card className="p-6">
            <h2 className="font-semibold text-base mb-4">Change Password</h2>
            <form onSubmit={handlePasswordChange} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="password"
                required
                placeholder="Current Password"
                value={passwords.currentPassword}
                onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              />
              <input
                type="password"
                required
                minLength={8}
                placeholder="New Password (min 8 chars)"
                value={passwords.newPassword}
                onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              />
              <div className="sm:col-span-2">
                <Button type="submit" variant="outline">
                  <KeyRound className="w-4 h-4" /> Update Password
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
}

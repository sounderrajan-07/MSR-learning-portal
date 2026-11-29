import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Megaphone, MessageCircle, Settings, Download, Send, Calendar, UserCheck } from 'lucide-react';
import { api } from '../../services/api';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';

export default function AdminOperationsPage() {
  const [doubts, setDoubts] = useState([]);
  const [batches, setBatches] = useState([]);
  const [courses, setCourses] = useState([]);
  const [settings, setSettings] = useState({ signupMode: 'register_with_approval', singleActiveSession: false });
  const [logs, setLogs] = useState([]);

  const [ann, setAnn] = useState({ title: '', content: '' });
  const [batchForm, setBatchForm] = useState({ name: '', courseId: '', scheduleText: 'Mon-Fri 7PM IST', liveClassLink: '' });
  const [replyText, setReplyText] = useState({});
  const [students, setStudents] = useState([]);
  const [attBatchId, setAttBatchId] = useState('');
  const [attDate, setAttDate] = useState(new Date().toISOString().slice(0, 10));
  const [attMap, setAttMap] = useState({});

  const load = async () => {
    const [dRes, bRes, cRes, sRes, stRes] = await Promise.all([
      api.get('/admin/doubts'),
      api.get('/admin/batches'),
      api.get('/admin/courses'),
      api.get('/admin/settings-logs'),
      api.get('/admin/students'),
    ]);
    setDoubts(dRes.data.data.doubts || []);
    const bList = bRes.data.data.batches || [];
    setBatches(bList);
    if (!attBatchId && bList[0]) setAttBatchId(bList[0]._id);
    const cList = cRes.data.data.courses || [];
    setCourses(cList);
    if (!batchForm.courseId && cList[0]) setBatchForm((f) => ({ ...f, courseId: cList[0]._id }));
    if (sRes.data.data.settings) setSettings(sRes.data.data.settings);
    setLogs(sRes.data.data.logs || []);
    setStudents(stRes.data.data.students || []);
  };

  useEffect(() => {
    load();
  }, []);

  const handleBackup = async () => {
    const res = await api.get('/admin/backup');
    const blob = new Blob([JSON.stringify(res.data.data, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `msr-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Operations, Settings & Logs</h1>
        <Button variant="outline" size="sm" onClick={handleBackup}>
          <Download className="w-4 h-4" /> Export DB Backup (JSON)
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Announcements */}
        <Card className="p-5 space-y-3">
          <h2 className="font-semibold text-sm flex items-center gap-1.5">
            <Megaphone className="w-4 h-4 text-blue-600" /> Broadcast Announcement
          </h2>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await api.post('/admin/announcements', ann);
              setAnn({ title: '', content: '' });
            }}
            className="space-y-2.5 text-xs"
          >
            <input
              required
              placeholder="Announcement Title"
              value={ann.title}
              onChange={(e) => setAnn({ ...ann, title: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            />
            <textarea
              required
              rows={3}
              placeholder="Message for all students..."
              value={ann.content}
              onChange={(e) => setAnn({ ...ann, content: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            />
            <Button type="submit" size="sm"><Send className="w-3.5 h-3.5" /> Publish</Button>
          </form>
        </Card>

        {/* Platform Settings */}
        <Card className="p-5 space-y-3">
          <h2 className="font-semibold text-sm flex items-center gap-1.5">
            <Settings className="w-4 h-4 text-blue-600" /> Platform Settings
          </h2>
          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-500 mb-1">Student Signup Mode</label>
              <select
                value={settings.signupMode}
                onChange={(e) => setSettings({ ...settings, signupMode: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              >
                <option value="register_with_approval">Self-Register + Admin Approval</option>
                <option value="admin_only">Admin-Created Accounts Only</option>
              </select>
            </div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(settings.singleActiveSession)}
                onChange={(e) => setSettings({ ...settings, singleActiveSession: e.target.checked })}
              />
              Enforce Single Active Session per User
            </label>
            <Button
              size="sm"
              onClick={async () => {
                await api.put('/admin/settings', {
                  signupMode: settings.signupMode,
                  singleActiveSession: settings.singleActiveSession,
                });
                load();
              }}
            >
              Save Settings
            </Button>
          </div>
        </Card>
      </div>

      {/* Batches */}
      <Card className="p-5 space-y-4">
        <h2 className="font-semibold text-sm flex items-center gap-1.5">
          <Calendar className="w-4 h-4 text-blue-600" /> Cohort Batches & Live Class Links
        </h2>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            await api.post('/admin/batches', batchForm);
            setBatchForm({ ...batchForm, name: '', liveClassLink: '' });
            load();
          }}
          className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs"
        >
          <input
            required
            placeholder="Batch Name (e.g. Nov 2026)"
            value={batchForm.name}
            onChange={(e) => setBatchForm({ ...batchForm, name: e.target.value })}
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
          />
          <select
            value={batchForm.courseId}
            onChange={(e) => setBatchForm({ ...batchForm, courseId: e.target.value })}
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
          >
            {courses.map((c) => (
              <option key={c._id} value={c._id}>{c.title}</option>
            ))}
          </select>
          <input
            placeholder="Meet / Zoom Link"
            value={batchForm.liveClassLink}
            onChange={(e) => setBatchForm({ ...batchForm, liveClassLink: e.target.value })}
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
          />
          <Button type="submit" size="sm">Create Batch</Button>
        </form>
        <div className="flex flex-wrap gap-2">
          {batches.map((b) => (
            <Badge key={b._id} tone="blue">{b.name} · {b.course?.title}</Badge>
          ))}
        </div>

        {/* Batch Attendance Marker */}
        {batches.length > 0 && (
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-bold flex items-center gap-1.5">
                <UserCheck className="w-4 h-4 text-emerald-600" /> Mark Attendance:
              </span>
              <select
                value={attBatchId}
                onChange={(e) => setAttBatchId(e.target.value)}
                className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              >
                {batches.map((b) => (
                  <option key={b._id} value={b._id}>{b.name}</option>
                ))}
              </select>
              <input
                type="date"
                value={attDate}
                onChange={(e) => setAttDate(e.target.value)}
                className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
              <Button
                size="sm"
                onClick={async () => {
                  const records = students.map((st) => ({ student: st._id, status: attMap[st._id] || 'present' }));
                  await api.post('/admin/attendance', { batchId: attBatchId, date: attDate, records });
                  toast.success('Attendance saved!');
                }}
              >
                Save Attendance
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs">
              {students.slice(0, 9).map((st) => (
                <div key={st._id} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-between gap-2">
                  <span className="truncate font-medium">{st.name}</span>
                  <select
                    value={attMap[st._id] || 'present'}
                    onChange={(e) => setAttMap({ ...attMap, [st._id]: e.target.value })}
                    className="px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px]"
                  >
                    <option value="present">Present</option>
                    <option value="late">Late</option>
                    <option value="absent">Absent</option>
                  </select>
                </div>
              ))}
            </div>
          </div>
        )}
      </Card>

      {/* Doubt Inbox */}
      <Card className="p-5 space-y-3">
        <h2 className="font-semibold text-sm flex items-center gap-1.5">
          <MessageCircle className="w-4 h-4 text-blue-600" /> Student Doubt / Q&A Inbox
        </h2>
        {doubts.length === 0 ? (
          <p className="text-xs text-slate-500">No student doubts yet.</p>
        ) : (
          <div className="space-y-3">
            {doubts.map((d) => (
              <div key={d._id} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">{d.student?.name} · {d.lesson?.title}</span>
                  <Badge tone={d.status === 'answered' ? 'green' : 'amber'}>{d.status}</Badge>
                </div>
                <p>{d.question}</p>
                <div className="flex gap-2">
                  <input
                    placeholder="Write reply..."
                    value={replyText[d._id] || ''}
                    onChange={(e) => setReplyText({ ...replyText, [d._id]: e.target.value })}
                    className="flex-1 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                  />
                  <Button
                    size="sm"
                    onClick={async () => {
                      await api.post(`/admin/doubts/${d._id}/reply`, { message: replyText[d._id] });
                      setReplyText({ ...replyText, [d._id]: '' });
                      load();
                    }}
                  >
                    Reply
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Audit Logs */}
      <Card className="p-5 space-y-3">
        <h2 className="font-semibold text-sm">Recent Audit / Activity Logs</h2>
        <div className="max-h-52 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800 text-xs">
          {logs.map((l) => (
            <div key={l._id} className="py-2 flex items-center justify-between">
              <span><strong>{l.action}</strong> by {l.user?.email || 'System'}</span>
              <span className="text-slate-400">{new Date(l.createdAt).toLocaleString()}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

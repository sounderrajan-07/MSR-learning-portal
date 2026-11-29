import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { UserPlus, Upload, Download, Search, BookPlus, Ban, CheckCircle, Trash2, KeyRound } from 'lucide-react';
import { api } from '../../services/api';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';

export default function AdminStudentsPage() {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [newStudent, setNewStudent] = useState({ name: '', email: '', phone: '', college: '' });
  const [showCreate, setShowCreate] = useState(false);
  const [enrollTarget, setEnrollTarget] = useState(null);
  const [enrollCourseId, setEnrollCourseId] = useState('');
  const [enrollExpiry, setEnrollExpiry] = useState('');

  const load = async () => {
    const [sRes, cRes] = await Promise.all([
      api.get('/admin/students', { params: { search, status: statusFilter } }),
      api.get('/admin/courses'),
    ]);
    setStudents(sRes.data.data.students || []);
    setCourses(cRes.data.data.courses || []);
  };

  useEffect(() => {
    load();
  }, [search, statusFilter]);

  const handleCreate = async (e) => {
    e.preventDefault();
    await api.post('/admin/students', newStudent);
    setNewStudent({ name: '', email: '', phone: '', college: '' });
    setShowCreate(false);
    load();
  };

  const handleToggleStatus = async (s) => {
    const next = s.status === 'suspended' ? 'active' : 'suspended';
    await api.put(`/admin/students/${s._id}`, { status: next });
    load();
  };

  const handleEnroll = async (e) => {
    e.preventDefault();
    await api.post(`/admin/students/${enrollTarget._id}/enroll`, {
      courseId: enrollCourseId,
      expiresAt: enrollExpiry || null,
    });
    setEnrollTarget(null);
    setEnrollExpiry('');
    load();
  };

  const handleExportCsv = () => {
    const csv = ['Name,Email,Status,XP,Streak']
      .concat(students.map((s) => `"${s.name}","${s.email}",${s.status},${s.xp},${s.streak?.currentStreak || 0}`))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'msr-students.csv';
    a.click();
  };

  const handleCsvUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const lines = text.split(/\r?\n/).slice(1).filter(Boolean);
    const rows = lines.map((line) => {
      const [name, email, phone, college] = line.split(',').map((v) => v?.replace(/"/g, '').trim());
      return { name, email, phone, college };
    });
    await api.post('/admin/students/bulk-import', { rows });
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Student Management</h1>
        <div className="flex flex-wrap gap-2">
          <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium">
            <Upload className="w-3.5 h-3.5" /> Import CSV
            <input type="file" accept=".csv" className="hidden" onChange={handleCsvUpload} />
          </label>
          <Button variant="outline" size="sm" onClick={handleExportCsv}>
            <Download className="w-3.5 h-3.5" /> Export CSV
          </Button>
          <Button size="sm" onClick={() => setShowCreate((v) => !v)}>
            <UserPlus className="w-3.5 h-3.5" /> Add Student
          </Button>
        </div>
      </div>

      {showCreate && (
        <Card className="p-5">
          <form onSubmit={handleCreate} className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <input
              required
              placeholder="Full Name"
              value={newStudent.name}
              onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
            />
            <input
              required
              type="email"
              placeholder="Email"
              value={newStudent.email}
              onChange={(e) => setNewStudent({ ...newStudent, email: e.target.value })}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
            />
            <input
              placeholder="College"
              value={newStudent.college}
              onChange={(e) => setNewStudent({ ...newStudent, college: e.target.value })}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
            />
            <Button type="submit" size="sm">Create (Default: Student@123)</Button>
          </form>
        </Card>
      )}

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or email..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
        >
          <option value="">All Statuses</option>
          <option value="active">Active</option>
          <option value="pending_approval">Pending Approval</option>
          <option value="suspended">Suspended</option>
        </select>
      </div>

      {/* Mobile Student Cards (<md) */}
      <div className="md:hidden space-y-3">
        {students.map((s) => (
          <Card key={s._id} className="p-4 space-y-3 text-xs">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-bold text-sm text-slate-900 dark:text-white">{s.name}</p>
                <p className="text-slate-500">{s.email}</p>
              </div>
              <Badge tone={s.status === 'active' ? 'green' : s.status === 'suspended' ? 'red' : 'amber'}>
                {s.status}
              </Badge>
            </div>
            <div className="flex flex-wrap gap-1">
              {(s.enrollments || []).map((e) => (
                <Badge key={e._id} tone="blue">{e.course?.title}</Badge>
              ))}
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
              <span>{s.xp} XP · {s.streak?.currentStreak || 0}d</span>
              <div className="flex gap-1.5">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setEnrollTarget(s);
                    setEnrollCourseId(courses[0]?._id || '');
                  }}
                >
                  <BookPlus className="w-3.5 h-3.5" /> Enroll
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={async () => {
                    await api.post(`/admin/students/${s._id}/reset-password`, { newPassword: 'Student@123' });
                    toast.success(`Password reset for ${s.name}`);
                  }}
                >
                  <KeyRound className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="hidden md:block overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800">
            <tr>
              <th className="p-3.5 font-semibold">Student</th>
              <th className="p-3.5 font-semibold">Status</th>
              <th className="p-3.5 font-semibold">Enrolled Courses</th>
              <th className="p-3.5 font-semibold">XP / Streak</th>
              <th className="p-3.5 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {students.map((s) => (
              <tr key={s._id}>
                <td className="p-3.5">
                  <p className="font-semibold text-slate-900 dark:text-white">{s.name}</p>
                  <p className="text-slate-500">{s.email}</p>
                </td>
                <td className="p-3.5">
                  <Badge tone={s.status === 'active' ? 'green' : s.status === 'suspended' ? 'red' : 'amber'}>
                    {s.status}
                  </Badge>
                </td>
                <td className="p-3.5">
                  <div className="flex flex-wrap gap-1">
                    {(s.enrollments || []).map((e) => (
                      <Badge key={e._id} tone="blue">{e.course?.title}</Badge>
                    ))}
                  </div>
                </td>
                <td className="p-3.5">
                  {s.xp} XP · {s.streak?.currentStreak || 0}d
                </td>
                <td className="p-3.5 text-right space-x-1.5 whitespace-nowrap">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      setEnrollTarget(s);
                      setEnrollCourseId(courses[0]?._id || '');
                    }}
                  >
                    <BookPlus className="w-3.5 h-3.5" /> Enroll
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleToggleStatus(s)} title="Suspend / Activate">
                    {s.status === 'suspended' ? <CheckCircle className="w-3.5 h-3.5" /> : <Ban className="w-3.5 h-3.5" />}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    title="Reset password to Student@123"
                    onClick={async () => {
                      await api.post(`/admin/students/${s._id}/reset-password`, { newPassword: 'Student@123' });
                      toast.success(`Password reset to Student@123 for ${s.name}`);
                    }}
                  >
                    <KeyRound className="w-3.5 h-3.5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={async () => {
                      await api.delete(`/admin/students/${s._id}`);
                      load();
                    }}
                  >
                    <Trash2 className="w-3.5 h-3.5 text-rose-500" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {enrollTarget && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <Card className="w-full max-w-md p-6 space-y-4">
            <h3 className="font-bold text-base">Enroll {enrollTarget.name}</h3>
            <form onSubmit={handleEnroll} className="space-y-3">
              <select
                value={enrollCourseId}
                onChange={(e) => setEnrollCourseId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
              >
                {courses.map((c) => (
                  <option key={c._id} value={c._id}>{c.title}</option>
                ))}
              </select>
              <div>
                <label className="block text-xs text-slate-500 mb-1">Access Expiry Date (optional)</label>
                <input
                  type="date"
                  value={enrollExpiry}
                  onChange={(e) => setEnrollExpiry(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                />
              </div>
              <div className="flex gap-2 justify-end">
                <Button type="button" variant="outline" size="sm" onClick={() => setEnrollTarget(null)}>Cancel</Button>
                <Button type="submit" size="sm">Confirm Enrollment</Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
}

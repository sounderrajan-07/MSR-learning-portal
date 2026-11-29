import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Copy, Trash2, Globe, FileEdit, Layers } from 'lucide-react';
import { api } from '../../services/api';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';

export default function AdminCoursesPage() {
  const [courses, setCourses] = useState([]);
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', price: 9999, duration: '8 Weeks', level: 'Beginner', category: 'Engineering' });

  const load = () => api.get('/admin/courses').then((res) => setCourses(res.data.data.courses || []));

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    await api.post('/admin/courses', form);
    setForm({ title: '', description: '', price: 9999, duration: '8 Weeks', level: 'Beginner', category: 'Engineering' });
    setShowCreate(false);
    load();
  };

  const togglePublish = async (c) => {
    await api.put(`/admin/courses/${c._id}`, { status: c.status === 'published' ? 'draft' : 'published' });
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Courses & Content</h1>
        <Link to="/admin/courses/new/builder">
          <Button size="sm">
            <Plus className="w-4 h-4" /> New Course Studio
          </Button>
        </Link>
      </div>

      {showCreate && (
        <Card className="p-5">
          <form onSubmit={handleCreate} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              required
              placeholder="Course Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
            />
            <input
              type="number"
              placeholder="Price (INR)"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
            />
            <input
              placeholder="Duration (e.g. 12 Weeks)"
              value={form.duration}
              onChange={(e) => setForm({ ...form, duration: e.target.value })}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
            />
            <select
              value={form.level}
              onChange={(e) => setForm({ ...form, level: e.target.value })}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
            >
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
              <option>Beginner to Advanced</option>
            </select>
            <textarea
              required
              rows={2}
              placeholder="Course Description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
            />
            <Button type="submit" size="sm" className="sm:col-span-2">Create Draft Course</Button>
          </form>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {courses.map((c) => (
          <Card key={c._id} className="p-5 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <Badge tone={c.status === 'published' ? 'green' : 'amber'}>{c.status}</Badge>
                <span className="text-xs text-slate-500">₹{c.price.toLocaleString('en-IN')} · {c.duration}</span>
              </div>
              <h2 className="font-bold text-base text-slate-900 dark:text-white">{c.title}</h2>
              <p className="text-xs text-slate-500 mt-1">
                {c.moduleCount} modules · {c.lessonCount} lessons · {c.problemCount} problems · {c.quizCount || 0} quizzes
              </p>
            </div>
            <div className="flex flex-wrap gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
              <Link to={`/admin/courses/${c._id}/builder`}>
                <Button size="sm">
                  <Layers className="w-3.5 h-3.5" /> Manage Content
                </Button>
              </Link>
              <Button variant="secondary" size="sm" onClick={() => togglePublish(c)}>
                {c.status === 'published' ? <FileEdit className="w-3.5 h-3.5" /> : <Globe className="w-3.5 h-3.5" />}
                {c.status === 'published' ? 'Unpublish' : 'Publish'}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={async () => {
                  await api.post(`/admin/courses/${c._id}/duplicate`);
                  load();
                }}
              >
                <Copy className="w-3.5 h-3.5" /> Duplicate
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={async () => {
                  await api.delete(`/admin/courses/${c._id}`);
                  load();
                }}
              >
                <Trash2 className="w-3.5 h-3.5 text-rose-500" />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

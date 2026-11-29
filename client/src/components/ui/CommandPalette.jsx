import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ArrowRight, Command } from 'lucide-react';
import { api } from '../../services/api';

export function CommandPalette({ role = 'student' }) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState({ lessons: [], problems: [] });

  const baseRoutes =
    role === 'admin'
      ? [
          { label: 'Admin Overview', to: '/admin' },
          { label: 'Student Management', to: '/admin/students' },
          { label: 'Courses & Builder', to: '/admin/courses' },
          { label: 'Submissions Queue', to: '/admin/submissions' },
          { label: 'Revenue & Coupons', to: '/admin/revenue' },
          { label: 'Operations & Logs', to: '/admin/operations' },
          { label: 'My Profile', to: '/admin/profile' },
        ]
      : [
          { label: 'Dashboard', to: '/student/dashboard' },
          { label: 'My Courses', to: '/student/courses' },
          { label: 'Coding Playground', to: '/student/playground' },
          { label: 'Assignments & Projects', to: '/student/assignments' },
          { label: 'Streaks & Achievements', to: '/student/achievements' },
          { label: 'Profile & Settings', to: '/student/profile' },
        ];

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!open || query.trim().length < 2 || role === 'admin') {
      setResults({ lessons: [], problems: [] });
      return;
    }
    const id = setTimeout(() => {
      api
        .get('/search', { params: { q: query } })
        .then((res) => setResults(res.data.data))
        .catch(() => {});
    }, 200);
    return () => clearTimeout(id);
  }, [query, open, role]);

  if (!open) return null;

  const filteredRoutes = baseRoutes.filter((r) => r.label.toLowerCase().includes(query.toLowerCase()));

  const go = (to) => {
    setOpen(false);
    setQuery('');
    navigate(to);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-start justify-center pt-20 p-4"
      onClick={() => setOpen(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
      >
        <div className="flex items-center gap-2.5 px-4 py-3 border-b border-slate-100 dark:border-slate-800">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, page, lesson, or problem..."
            className="flex-1 bg-transparent text-sm focus:outline-none"
          />
          <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-semibold text-slate-500 flex items-center gap-1">
            <Command className="w-3 h-3" /> K
          </span>
        </div>

        <div className="max-h-72 overflow-y-auto p-2 space-y-1 text-xs">
          {filteredRoutes.map((r) => (
            <button
              key={r.to}
              onClick={() => go(r.to)}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-blue-50 dark:hover:bg-slate-800 text-left font-medium"
            >
              <span>{r.label}</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            </button>
          ))}
          {results.lessons.map((l) => (
            <button
              key={l._id}
              onClick={() => go(`/student/courses/${l.course}/lessons/${l._id}`)}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-blue-50 dark:hover:bg-slate-800 text-left"
            >
              <span>Lesson Day {l.dayNumber}: {l.title}</span>
              <ArrowRight className="w-3.5 h-3.5 text-blue-500" />
            </button>
          ))}
          {results.problems.map((p) => (
            <button
              key={p._id}
              onClick={() => go(`/student/courses/${p.course}/problems`)}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-blue-50 dark:hover:bg-slate-800 text-left"
            >
              <span>Problem: {p.title}</span>
              <ArrowRight className="w-3.5 h-3.5 text-emerald-500" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

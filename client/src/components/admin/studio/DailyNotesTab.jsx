import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import toast from 'react-hot-toast';
import { Plus, Save, Trash2 } from 'lucide-react';
import { api } from '../../../services/api';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';

export function DailyNotesTab({ courseId, modules, lessons, onRefresh }) {
  const [selectedId, setSelectedId] = useState(lessons[0]?._id || 'new');
  const current = lessons.find((l) => l._id === selectedId);

  const [form, setForm] = useState(() =>
    current
      ? {
          moduleId: current.module,
          title: current.title,
          dayNumber: current.dayNumber,
          videoUrl: current.videoUrl || '',
          estimatedMinutes: current.estimatedMinutes || 30,
          xpReward: current.xpReward || 25,
          topicsText: (current.topics || []).join(', '),
          contentMarkdown: current.contentMarkdown || '',
        }
      : {
          moduleId: modules[0]?._id || '',
          title: '',
          dayNumber: lessons.length + 1,
          videoUrl: '',
          estimatedMinutes: 30,
          xpReward: 25,
          topicsText: '',
          contentMarkdown: '# Day Lesson\n\nWrite Markdown notes here...',
        }
  );

  const selectLesson = (lesson) => {
    if (!lesson) {
      setSelectedId('new');
      setForm({
        moduleId: modules[0]?._id || '',
        title: '',
        dayNumber: lessons.length + 1,
        videoUrl: '',
        estimatedMinutes: 30,
        xpReward: 25,
        topicsText: '',
        contentMarkdown: '# New Daily Lesson\n\nWrite Markdown notes here...',
      });
      return;
    }
    setSelectedId(lesson._id);
    setForm({
      moduleId: lesson.module,
      title: lesson.title,
      dayNumber: lesson.dayNumber,
      videoUrl: lesson.videoUrl || '',
      estimatedMinutes: lesson.estimatedMinutes || 30,
      xpReward: lesson.xpReward || 25,
      topicsText: (lesson.topics || []).join(', '),
      contentMarkdown: lesson.contentMarkdown || '',
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const payload = {
      moduleId: form.moduleId,
      module: form.moduleId,
      title: form.title,
      dayNumber: Number(form.dayNumber),
      videoUrl: form.videoUrl,
      estimatedMinutes: Number(form.estimatedMinutes),
      xpReward: Number(form.xpReward),
      topics: form.topicsText.split(',').map((t) => t.trim()).filter(Boolean),
      contentMarkdown: form.contentMarkdown,
    };

    if (selectedId === 'new') {
      await api.post(`/admin/courses/${courseId}/lessons`, payload);
      toast.success('Daily lesson created!');
    } else {
      await api.put(`/admin/lessons/${selectedId}`, payload);
      toast.success('Lesson notes saved!');
    }
    onRefresh();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      {/* Lesson Picker */}
      <Card className="lg:col-span-3 p-3 space-y-2">
        <Button size="sm" variant="secondary" className="w-full" onClick={() => selectLesson(null)}>
          <Plus className="w-3.5 h-3.5" /> New Daily Lesson
        </Button>
        <div className="space-y-1 max-h-[500px] overflow-y-auto">
          {lessons.map((l) => (
            <button
              key={l._id}
              onClick={() => selectLesson(l)}
              className={`w-full text-left p-2.5 rounded-xl text-xs transition-colors ${
                selectedId === l._id ? 'bg-blue-50 text-blue-700 font-bold dark:bg-blue-950/50' : 'hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              Day {l.dayNumber}: {l.title}
            </button>
          ))}
        </div>
      </Card>

      {/* Split Markdown Editor + Live Preview */}
      <Card className="lg:col-span-9 p-5">
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
            <select
              value={form.moduleId}
              onChange={(e) => setForm({ ...form, moduleId: e.target.value })}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            >
              {modules.map((m) => (
                <option key={m._id} value={m._id}>{m.title}</option>
              ))}
            </select>
            <input
              required
              placeholder="Lesson Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            />
            <input
              type="number"
              placeholder="Day #"
              value={form.dayNumber}
              onChange={(e) => setForm({ ...form, dayNumber: e.target.value })}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            />
            <input
              placeholder="YouTube Video URL (optional)"
              value={form.videoUrl}
              onChange={(e) => setForm({ ...form, videoUrl: e.target.value })}
              className="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            />
            <input
              placeholder="Topics (comma-separated)"
              value={form.topicsText}
              onChange={(e) => setForm({ ...form, topicsText: e.target.value })}
              className="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            />
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1">Markdown Source</label>
              <textarea
                rows={14}
                value={form.contentMarkdown}
                onChange={(e) => setForm({ ...form, contentMarkdown: e.target.value })}
                className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-900 text-slate-100 font-mono text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1">Live Preview</label>
              <div className="h-[310px] overflow-y-auto p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 prose prose-sm dark:prose-invert max-w-none">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{form.contentMarkdown}</ReactMarkdown>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            {selectedId !== 'new' ? (
              <Button
                type="button"
                variant="danger"
                size="sm"
                onClick={async () => {
                  await api.delete(`/admin/lessons/${selectedId}`);
                  toast.success('Lesson deleted');
                  selectLesson(null);
                  onRefresh();
                }}
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete Lesson
              </Button>
            ) : <div />}
            <Button type="submit" size="sm">
              <Save className="w-3.5 h-3.5" /> {selectedId === 'new' ? 'Create Lesson' : 'Save Notes'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}

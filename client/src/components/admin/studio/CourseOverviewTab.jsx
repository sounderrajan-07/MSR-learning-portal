import { useState } from 'react';
import toast from 'react-hot-toast';
import { Save } from 'lucide-react';
import { api } from '../../../services/api';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';

export function CourseOverviewTab({ course, isNew = false, onCreated, onSaved }) {
  const [form, setForm] = useState({
    title: course.title || '',
    shortDescription: course.shortDescription || '',
    description: course.description || '',
    thumbnail: course.thumbnail || '',
    price: course.price || 0,
    discountPrice: course.discountPrice ?? '',
    duration: course.duration || '',
    level: course.level || 'Beginner',
    category: course.category || '',
    roadmapSummaryText: (course.roadmapSummary || []).join('\n'),
    outcomesText: (course.outcomes || []).join('\n'),
    prerequisitesText: (course.prerequisites || []).join('\n'),
  });
  const [saving, setSaving] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        title: form.title,
        shortDescription: form.shortDescription || form.description.slice(0, 140),
        description: form.description,
        thumbnail: form.thumbnail,
        price: Number(form.price),
        discountPrice: form.discountPrice === '' ? null : Number(form.discountPrice),
        duration: form.duration,
        level: form.level,
        category: form.category,
        roadmapSummary: form.roadmapSummaryText.split('\n').map((s) => s.trim()).filter(Boolean),
        outcomes: form.outcomesText.split('\n').map((s) => s.trim()).filter(Boolean),
        prerequisites: form.prerequisitesText.split('\n').map((s) => s.trim()).filter(Boolean),
      };

      if (isNew) {
        const res = await api.post('/admin/courses', payload);
        toast.success('Course created! Now add Modules & Lessons.');
        onCreated?.(res.data.data.course);
      } else {
        await api.put(`/admin/courses/${course._id}`, payload);
        toast.success('Course overview updated!');
        onSaved?.();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update course');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card className="p-6">
      <form onSubmit={handleSave} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1">Course Title</label>
            <input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Category</label>
            <input
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Price (INR)</label>
            <input
              type="number"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Discount Price (optional)</label>
            <input
              type="number"
              value={form.discountPrice}
              onChange={(e) => setForm({ ...form, discountPrice: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Duration</label>
            <input
              value={form.duration}
              onChange={(e) => setForm({ ...form, duration: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Level</label>
            <select
              value={form.level}
              onChange={(e) => setForm({ ...form, level: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            >
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
              <option>Beginner to Intermediate</option>
              <option>Beginner to Advanced</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold mb-1">Thumbnail URL</label>
            <input
              value={form.thumbnail}
              onChange={(e) => setForm({ ...form, thumbnail: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            />
          </div>
          {form.thumbnail && (
            <img src={form.thumbnail} alt="Preview" className="h-20 w-full object-cover rounded-xl border border-slate-200" />
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold mb-1">Full Description</label>
          <textarea
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1">Roadmap Summary (1 per line)</label>
            <textarea
              rows={4}
              value={form.roadmapSummaryText}
              onChange={(e) => setForm({ ...form, roadmapSummaryText: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Outcomes (1 per line)</label>
            <textarea
              rows={4}
              value={form.outcomesText}
              onChange={(e) => setForm({ ...form, outcomesText: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Prerequisites (1 per line)</label>
            <textarea
              rows={4}
              value={form.prerequisitesText}
              onChange={(e) => setForm({ ...form, prerequisitesText: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
            />
          </div>
        </div>

        <Button type="submit" loading={saving}>
          <Save className="w-4 h-4" /> {isNew ? 'Create Course & Continue →' : 'Save Course Overview'}
        </Button>
      </form>
    </Card>
  );
}

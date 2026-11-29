import { useState } from 'react';
import toast from 'react-hot-toast';
import { ArrowUp, ArrowDown, Plus, Trash2, Save } from 'lucide-react';
import { api } from '../../../services/api';
import { Card } from '../../ui/Card';
import { Badge } from '../../ui/Badge';
import { Button } from '../../ui/Button';

export function RoadmapModulesTab({ courseId, modules, lessons, onRefresh }) {
  const [modList, setModList] = useState(modules);
  const [lessonList, setLessonList] = useState(lessons);
  const [newMod, setNewMod] = useState({ title: '', description: '', weekNumber: modules.length + 1 });

  const moveItem = (arr, setter, idx, dir) => {
    const next = [...arr];
    const target = idx + dir;
    if (target < 0 || target >= next.length) return;
    [next[idx], next[target]] = [next[target], next[idx]];
    setter(next);
  };

  const handleSaveOrder = async () => {
    await api.put(`/admin/courses/${courseId}/reorder`, {
      moduleIds: modList.map((m) => m._id),
      lessonIds: lessonList.map((l) => l._id),
    });
    toast.success('Roadmap order saved!');
    onRefresh();
  };

  const handleAddModule = async (e) => {
    e.preventDefault();
    await api.post(`/admin/courses/${courseId}/modules`, newMod);
    toast.success('Module added');
    setNewMod({ title: '', description: '', weekNumber: modList.length + 2 });
    onRefresh();
  };

  return (
    <div className="space-y-6">
      <Card className="p-5">
        <h3 className="font-bold text-sm mb-3">Add New Module</h3>
        <form onSubmit={handleAddModule} className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
          <input
            required
            placeholder="Module Title"
            value={newMod.title}
            onChange={(e) => setNewMod({ ...newMod, title: e.target.value })}
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
          />
          <input
            placeholder="Short Description"
            value={newMod.description}
            onChange={(e) => setNewMod({ ...newMod, description: e.target.value })}
            className="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
          />
          <Button type="submit" size="sm">
            <Plus className="w-3.5 h-3.5" /> Add Module
          </Button>
        </form>
      </Card>

      <div className="flex items-center justify-between">
        <h3 className="font-bold text-sm">Modules & Daily Roadmap Order</h3>
        <Button size="sm" onClick={handleSaveOrder}>
          <Save className="w-3.5 h-3.5" /> Save Order
        </Button>
      </div>

      <div className="space-y-4">
        {modList.map((mod, mIdx) => {
          const modLessons = lessonList.filter((l) => String(l.module) === String(mod._id));
          return (
            <Card key={mod._id} className="p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <Badge tone="blue">Week {mIdx + 1}</Badge>
                  <h4 className="font-bold text-base mt-1">{mod.title}</h4>
                  <p className="text-xs text-slate-500">{mod.description}</p>
                </div>
                <div className="flex items-center gap-1">
                  <Button variant="outline" size="sm" onClick={() => moveItem(modList, setModList, mIdx, -1)}>
                    <ArrowUp className="w-3.5 h-3.5" />
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => moveItem(modList, setModList, mIdx, 1)}>
                    <ArrowDown className="w-3.5 h-3.5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={async () => {
                      await api.delete(`/admin/modules/${mod._id}`);
                      toast.success('Module deleted');
                      onRefresh();
                    }}
                  >
                    <Trash2 className="w-3.5 h-3.5 text-rose-500" />
                  </Button>
                </div>
              </div>

              <div className="pl-4 border-l-2 border-blue-100 dark:border-slate-800 space-y-2">
                {modLessons.map((lesson) => {
                  const globalIdx = lessonList.findIndex((l) => l._id === lesson._id);
                  return (
                    <div
                      key={lesson._id}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 flex items-center justify-between text-xs"
                    >
                      <span>
                        <strong>Day {globalIdx + 1}:</strong> {lesson.title}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => moveItem(lessonList, setLessonList, globalIdx, -1)}
                          className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => moveItem(lessonList, setLessonList, globalIdx, 1)}
                          className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

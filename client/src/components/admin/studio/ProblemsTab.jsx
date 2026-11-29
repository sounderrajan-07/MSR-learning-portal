import { useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, Save, Trash2 } from 'lucide-react';
import { api } from '../../../services/api';
import { Card } from '../../ui/Card';
import { Badge } from '../../ui/Badge';
import { Button } from '../../ui/Button';

export function ProblemsTab({ courseId, problems, onRefresh }) {
  const [selectedId, setSelectedId] = useState(problems[0]?._id || 'new');
  const current = problems.find((p) => p._id === selectedId);

  const mapToForm = (p) =>
    p
      ? {
          title: p.title,
          type: p.type || 'coding',
          difficulty: p.difficulty || 'easy',
          xpReward: p.xpReward || 50,
          description: p.description || '',
          hintsText: (p.hints || []).join('\n'),
          jsStarter: p.starterCode?.javascript || '',
          pyStarter: p.starterCode?.python || '',
          testCases: p.testCases?.length ? p.testCases : [{ input: '', expectedOutput: '', isHidden: false }],
          optionsText: (p.options || []).join('\n'),
          correctOptionIndex: p.correctOptionIndex ?? 0,
          expectedKeywordsText: (p.expectedKeywords || []).join(', '),
          solutionExplanation: p.solutionExplanation || '',
        }
      : {
          title: '',
          type: 'coding',
          difficulty: 'easy',
          xpReward: 50,
          description: '',
          hintsText: '',
          jsStarter: 'function solve() {\n  // Write your code\n}\n',
          pyStarter: 'def solve():\n    pass\n',
          testCases: [{ input: '', expectedOutput: '', isHidden: false }],
          optionsText: 'Option A\nOption B\nOption C\nOption D',
          correctOptionIndex: 0,
          expectedKeywordsText: '',
          solutionExplanation: '',
        };

  const [form, setForm] = useState(() => mapToForm(current));

  const selectProblem = (p) => {
    setSelectedId(p ? p._id : 'new');
    setForm(mapToForm(p));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const payload = {
      title: form.title,
      type: form.type,
      difficulty: form.difficulty,
      xpReward: Number(form.xpReward),
      description: form.description,
      hints: form.hintsText.split('\n').map((h) => h.trim()).filter(Boolean),
      starterCode: { javascript: form.jsStarter, python: form.pyStarter },
      testCases: form.testCases.filter((t) => t.expectedOutput.trim() !== ''),
      options: form.optionsText.split('\n').map((o) => o.trim()).filter(Boolean),
      correctOptionIndex: Number(form.correctOptionIndex),
      expectedKeywords: form.expectedKeywordsText.split(',').map((k) => k.trim()).filter(Boolean),
      solutionExplanation: form.solutionExplanation,
    };

    if (selectedId === 'new') {
      await api.post(`/admin/courses/${courseId}/problems`, payload);
      toast.success('Problem created!');
    } else {
      await api.put(`/admin/problems/${selectedId}`, payload);
      toast.success('Problem updated!');
    }
    onRefresh();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <Card className="lg:col-span-3 p-3 space-y-2">
        <Button size="sm" variant="secondary" className="w-full" onClick={() => selectProblem(null)}>
          <Plus className="w-3.5 h-3.5" /> New Problem
        </Button>
        <div className="space-y-1 max-h-[500px] overflow-y-auto">
          {problems.map((p) => (
            <button
              key={p._id}
              onClick={() => selectProblem(p)}
              className={`w-full text-left p-2.5 rounded-xl text-xs transition-colors ${
                selectedId === p._id ? 'bg-blue-50 text-blue-700 font-bold dark:bg-blue-950/50' : 'hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <div className="flex items-center justify-between mb-0.5">
                <Badge tone="slate">{p.type}</Badge>
                <span className="capitalize text-[10px] text-slate-400">{p.difficulty}</span>
              </div>
              <p className="truncate">{p.title}</p>
            </button>
          ))}
        </div>
      </Card>

      <Card className="lg:col-span-9 p-5">
        <form onSubmit={handleSave} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <input
              required
              placeholder="Problem Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            />
            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            >
              <option value="coding">Coding</option>
              <option value="mcq">MCQ</option>
              <option value="short_answer">Short Answer</option>
            </select>
            <select
              value={form.difficulty}
              onChange={(e) => setForm({ ...form, difficulty: e.target.value })}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            >
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>

          <textarea
            required
            rows={3}
            placeholder="Problem Description..."
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
          />

          {form.type === 'coding' && (
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">JavaScript Starter</label>
                  <textarea
                    rows={4}
                    value={form.jsStarter}
                    onChange={(e) => setForm({ ...form, jsStarter: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-slate-900 text-slate-100 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Python Starter</label>
                  <textarea
                    rows={4}
                    value={form.pyStarter}
                    onChange={(e) => setForm({ ...form, pyStarter: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-slate-900 text-slate-100 font-mono"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">Test Cases</span>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      setForm({ ...form, testCases: [...form.testCases, { input: '', expectedOutput: '', isHidden: false }] })
                    }
                  >
                    + Add Test Case
                  </Button>
                </div>
                {form.testCases.map((tc, idx) => (
                  <div key={idx} className="grid grid-cols-1 sm:grid-cols-5 gap-2 items-center">
                    <input
                      placeholder="stdin"
                      value={tc.input}
                      onChange={(e) => {
                        const next = [...form.testCases];
                        next[idx].input = e.target.value;
                        setForm({ ...form, testCases: next });
                      }}
                      className="sm:col-span-2 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono"
                    />
                    <input
                      placeholder="Expected stdout"
                      value={tc.expectedOutput}
                      onChange={(e) => {
                        const next = [...form.testCases];
                        next[idx].expectedOutput = e.target.value;
                        setForm({ ...form, testCases: next });
                      }}
                      className="sm:col-span-2 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono"
                    />
                    <label className="flex items-center gap-1.5">
                      <input
                        type="checkbox"
                        checked={tc.isHidden}
                        onChange={(e) => {
                          const next = [...form.testCases];
                          next[idx].isHidden = e.target.checked;
                          setForm({ ...form, testCases: next });
                        }}
                      />
                      Hidden
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {form.type === 'mcq' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <textarea
                rows={4}
                placeholder="Options (1 per line)"
                value={form.optionsText}
                onChange={(e) => setForm({ ...form, optionsText: e.target.value })}
                className="sm:col-span-2 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
              <div>
                <label className="block font-semibold mb-1">Correct Option Index (0-based)</label>
                <input
                  type="number"
                  min={0}
                  value={form.correctOptionIndex}
                  onChange={(e) => setForm({ ...form, correctOptionIndex: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>
            </div>
          )}

          {form.type === 'short_answer' && (
            <input
              placeholder="Expected Keywords (comma-separated)"
              value={form.expectedKeywordsText}
              onChange={(e) => setForm({ ...form, expectedKeywordsText: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            />
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <textarea
              rows={2}
              placeholder="Hints (1 per line)"
              value={form.hintsText}
              onChange={(e) => setForm({ ...form, hintsText: e.target.value })}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            />
            <textarea
              rows={2}
              placeholder="Official Solution Explanation"
              value={form.solutionExplanation}
              onChange={(e) => setForm({ ...form, solutionExplanation: e.target.value })}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            />
          </div>

          <div className="flex items-center justify-between">
            {selectedId !== 'new' ? (
              <Button
                type="button"
                variant="danger"
                size="sm"
                onClick={async () => {
                  await api.delete(`/admin/problems/${selectedId}`);
                  toast.success('Problem deleted');
                  selectProblem(null);
                  onRefresh();
                }}
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </Button>
            ) : <div />}
            <Button type="submit" size="sm">
              <Save className="w-3.5 h-3.5" /> {selectedId === 'new' ? 'Create Problem' : 'Save Problem'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}

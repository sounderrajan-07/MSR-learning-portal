import { useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, Trash2 } from 'lucide-react';
import { api } from '../../../services/api';
import { Card } from '../../ui/Card';
import { Badge } from '../../ui/Badge';
import { Button } from '../../ui/Button';

export function QuizzesAssignmentsTab({ courseId, modules, quizzes, assignments, onRefresh }) {
  const [quizForm, setQuizForm] = useState({
    moduleId: modules[0]?._id || '',
    title: '',
    durationMinutes: 15,
    passingScorePercent: 60,
    questionText: '',
    optionsText: 'Option A\nOption B\nOption C\nOption D',
    correctIndex: 0,
  });

  const [assignForm, setAssignForm] = useState({
    title: '',
    description: '',
    dueDate: new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10),
    maxMarks: 100,
    milestoneStage: 'homework',
  });

  const handleAddQuiz = async (e) => {
    e.preventDefault();
    await api.post(`/admin/courses/${courseId}/quizzes`, {
      module: quizForm.moduleId,
      title: quizForm.title,
      durationMinutes: Number(quizForm.durationMinutes),
      passingScorePercent: Number(quizForm.passingScorePercent),
      questions: [
        {
          question: quizForm.questionText,
          options: quizForm.optionsText.split('\n').map((o) => o.trim()).filter(Boolean),
          correctIndex: Number(quizForm.correctIndex),
        },
      ],
    });
    toast.success('Quiz added!');
    setQuizForm({ ...quizForm, title: '', questionText: '' });
    onRefresh();
  };

  const handleAddAssignment = async (e) => {
    e.preventDefault();
    await api.post(`/admin/courses/${courseId}/assignments`, {
      title: assignForm.title,
      description: assignForm.description,
      dueDate: new Date(assignForm.dueDate),
      maxMarks: Number(assignForm.maxMarks),
      milestoneStage: assignForm.milestoneStage,
      isFinalProject: assignForm.milestoneStage !== 'homework',
    });
    toast.success('Assignment / Milestone added!');
    setAssignForm({ ...assignForm, title: '', description: '' });
    onRefresh();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Module Quizzes */}
      <Card className="p-5 space-y-4">
        <h3 className="font-bold text-base">Module Quizzes ({quizzes.length})</h3>
        <form onSubmit={handleAddQuiz} className="space-y-3 text-xs p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60">
          <select
            value={quizForm.moduleId}
            onChange={(e) => setQuizForm({ ...quizForm, moduleId: e.target.value })}
            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
          >
            {modules.map((m) => (
              <option key={m._id} value={m._id}>{m.title}</option>
            ))}
          </select>
          <input
            required
            placeholder="Quiz Title"
            value={quizForm.title}
            onChange={(e) => setQuizForm({ ...quizForm, title: e.target.value })}
            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
          />
          <input
            required
            placeholder="Sample Question 1"
            value={quizForm.questionText}
            onChange={(e) => setQuizForm({ ...quizForm, questionText: e.target.value })}
            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
          />
          <textarea
            rows={3}
            placeholder="Options (1 per line)"
            value={quizForm.optionsText}
            onChange={(e) => setQuizForm({ ...quizForm, optionsText: e.target.value })}
            className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
          />
          <Button type="submit" size="sm">
            <Plus className="w-3.5 h-3.5" /> Add Quiz
          </Button>
        </form>

        <div className="space-y-2">
          {quizzes.map((q) => (
            <div key={q._id} className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
              <div>
                <p className="font-bold">{q.title}</p>
                <p className="text-slate-500">{q.questions?.length || 0} questions · Pass {q.passingScorePercent}%</p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={async () => {
                  await api.delete(`/admin/quizzes/${q._id}`);
                  toast.success('Quiz deleted');
                  onRefresh();
                }}
              >
                <Trash2 className="w-3.5 h-3.5 text-rose-500" />
              </Button>
            </div>
          ))}
        </div>
      </Card>

      {/* Assignments & Final Project */}
      <Card className="p-5 space-y-4">
        <h3 className="font-bold text-base">Assignments & Capstone ({assignments.length})</h3>
        <form onSubmit={handleAddAssignment} className="space-y-3 text-xs p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60">
          <input
            required
            placeholder="Assignment / Milestone Title"
            value={assignForm.title}
            onChange={(e) => setAssignForm({ ...assignForm, title: e.target.value })}
            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
          />
          <textarea
            required
            rows={2}
            placeholder="Instructions & Deliverables..."
            value={assignForm.description}
            onChange={(e) => setAssignForm({ ...assignForm, description: e.target.value })}
            className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
          />
          <div className="grid grid-cols-3 gap-2">
            <select
              value={assignForm.milestoneStage}
              onChange={(e) => setAssignForm({ ...assignForm, milestoneStage: e.target.value })}
              className="px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
            >
              <option value="homework">Homework</option>
              <option value="proposal">Project Proposal</option>
              <option value="milestone">Project Milestone</option>
              <option value="final">Final Capstone</option>
            </select>
            <input
              type="date"
              value={assignForm.dueDate}
              onChange={(e) => setAssignForm({ ...assignForm, dueDate: e.target.value })}
              className="px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
            />
            <input
              type="number"
              value={assignForm.maxMarks}
              onChange={(e) => setAssignForm({ ...assignForm, maxMarks: e.target.value })}
              className="px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
            />
          </div>
          <Button type="submit" size="sm">
            <Plus className="w-3.5 h-3.5" /> Add Assignment
          </Button>
        </form>

        <div className="space-y-2">
          {assignments.map((a) => (
            <div key={a._id} className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
              <div>
                <div className="flex items-center gap-1.5 mb-0.5">
                  <Badge tone="blue">{a.milestoneStage}</Badge>
                  <span className="text-slate-400">Due {new Date(a.dueDate).toLocaleDateString()}</span>
                </div>
                <p className="font-bold">{a.title}</p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={async () => {
                  await api.delete(`/admin/assignments/${a._id}`);
                  toast.success('Assignment deleted');
                  onRefresh();
                }}
              >
                <Trash2 className="w-3.5 h-3.5 text-rose-500" />
              </Button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

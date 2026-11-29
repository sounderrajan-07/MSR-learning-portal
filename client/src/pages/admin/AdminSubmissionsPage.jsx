import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { ExternalLink, CheckCircle } from 'lucide-react';
import { api } from '../../services/api';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { LottieAnimation } from '../../components/ui/LottieAnimation';

export default function AdminSubmissionsPage() {
  const [submissions, setSubmissions] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [grading, setGrading] = useState(null);
  const [marks, setMarks] = useState(90);
  const [feedback, setFeedback] = useState('');
  const [gradeStatus, setGradeStatus] = useState('graded');

  const load = () =>
    api
      .get('/admin/submissions', { params: { status: statusFilter } })
      .then((res) => setSubmissions(res.data.data.submissions || []));

  useEffect(() => {
    load();
  }, [statusFilter]);

  const handleGrade = async (e) => {
    e.preventDefault();
    await api.post(`/admin/submissions/${grading._id}/grade`, {
      marks: Number(marks),
      feedback,
      status: gradeStatus,
    });
    toast.success('Submission graded & student notified!');
    setGrading(null);
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Submissions & Grading</h1>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
        >
          <option value="">All Statuses</option>
          <option value="submitted">Submitted</option>
          <option value="late">Late</option>
          <option value="graded">Graded</option>
          <option value="resubmission_requested">Resubmission Requested</option>
        </select>
      </div>

      {submissions.length === 0 ? (
        <Card className="p-10 text-center space-y-2">
          <LottieAnimation name="empty-state" className="w-32 h-28 mx-auto" />
          <p className="text-sm text-slate-500">No submissions in queue.</p>
        </Card>
      ) : (
        <div className="space-y-3">
          {submissions.map((s) => (
            <Card key={s._id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="blue">{s.course?.title}</Badge>
                  <Badge tone={s.status === 'graded' ? 'green' : s.status === 'late' ? 'red' : 'amber'}>
                    {s.status}
                  </Badge>
                </div>
                <p className="font-bold text-sm text-slate-900 dark:text-white">
                  {s.assignment?.title} — <span className="font-normal text-slate-500">{s.student?.name}</span>
                </p>
                <div className="flex flex-wrap gap-3 text-xs text-blue-600">
                  {s.githubUrl && (
                    <a href={s.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
                      GitHub <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  {s.liveDemoUrl && (
                    <a href={s.liveDemoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
                      Live Demo <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  {s.fileUrl && (
                    <a href={s.fileUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
                      Download File <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
              <Button
                size="sm"
                onClick={() => {
                  setGrading(s);
                  setMarks(s.marks ?? s.assignment?.maxMarks ?? 100);
                  setFeedback(s.feedback || '');
                }}
              >
                <CheckCircle className="w-3.5 h-3.5" /> {s.status === 'graded' ? 'Update Grade' : 'Grade'}
              </Button>
            </Card>
          ))}
        </div>
      )}

      {grading && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <Card className="w-full max-w-md p-6 space-y-4">
            <h3 className="font-bold text-base">Grade: {grading.assignment?.title}</h3>
            <form onSubmit={handleGrade} className="space-y-3">
              <div>
                <label className="block text-xs text-slate-500 mb-1">Marks (Max: {grading.assignment?.maxMarks})</label>
                <input
                  type="number"
                  required
                  value={marks}
                  onChange={(e) => setMarks(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                />
              </div>
              <select
                value={gradeStatus}
                onChange={(e) => setGradeStatus(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
              >
                <option value="graded">Approve & Grade</option>
                <option value="resubmission_requested">Request Resubmission</option>
              </select>
              <textarea
                rows={3}
                placeholder="Mentor feedback..."
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
              />
              <div className="flex gap-2 justify-end">
                <Button type="button" variant="outline" size="sm" onClick={() => setGrading(null)}>Cancel</Button>
                <Button type="submit" size="sm">Save Grade</Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
}

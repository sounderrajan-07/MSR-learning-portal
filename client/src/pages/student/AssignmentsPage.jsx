import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import {
  ClipboardCheck,
  Clock,
  ExternalLink,
  GitBranch,
  Globe,
  MessageSquare,
  Send,
  X,
} from 'lucide-react';
import { api } from '../../services/api';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Skeleton } from '../../components/ui/Skeleton';
import { LottieAnimation } from '../../components/ui/LottieAnimation';

const STATUS_TONE = {
  pending: 'amber',
  submitted: 'blue',
  late: 'red',
  graded: 'green',
  resubmission_requested: 'amber',
};

function getDeadlineInfo(dueDate) {
  const diff = new Date(dueDate) - new Date();
  if (diff <= 0) return { label: 'Past due', urgent: 'red' };
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  return {
    label: `${days}d ${hours}h left`,
    urgent: days < 2 ? 'red' : days < 5 ? 'amber' : 'slate',
  };
}

export default function AssignmentsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('all');
  const [activeItem, setActiveItem] = useState(null);

  const [githubUrl, setGithubUrl] = useState('');
  const [liveDemoUrl, setLiveDemoUrl] = useState('');
  const [textAnswer, setTextAnswer] = useState('');
  const [description, setDescription] = useState('');
  const [file, setFile] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [uploadPct, setUploadPct] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [openGuideId, setOpenGuideId] = useState(null);

  const loadAssignments = () =>
    api.get('/assignments/my').then((res) => setItems(res.data.data.assignments || []));

  useEffect(() => {
    loadAssignments().finally(() => setLoading(false));
  }, []);

  const openModal = (item) => {
    setActiveItem(item);
    setGithubUrl(item.submission?.githubUrl || '');
    setLiveDemoUrl(item.submission?.liveDemoUrl || '');
    setTextAnswer(item.submission?.textAnswer || '');
    setDescription(item.submission?.description || '');
    setFile(null);
    setUploadPct(0);
    setSubmittedSuccess(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setUploadPct(20);
    try {
      const formData = new FormData();
      if (file) formData.append('file', file);
      formData.append('githubUrl', githubUrl);
      formData.append('liveDemoUrl', liveDemoUrl);
      formData.append('textAnswer', textAnswer);
      formData.append('description', description);

      await api.post(
        `/courses/${activeItem.course._id}/assignments/${activeItem._id}/submit`,
        formData,
        {
          headers: { 'Content-Type': 'multipart/form-data' },
          onUploadProgress: (ev) => {
            if (ev.total) setUploadPct(Math.round((ev.loaded / ev.total) * 100));
          },
        }
      );
      setUploadPct(100);
      setSubmittedSuccess(true);
      toast.success('Assignment submitted!');
      await loadAssignments();
      setTimeout(() => setActiveItem(null), 1100);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Submission failed');
      setUploadPct(0);
    } finally {
      setSubmitting(false);
    }
  };

  const filtered = items.filter((i) => {
    if (tab === 'homework') return !i.isFinalProject;
    if (tab === 'project') return i.isFinalProject;
    return true;
  });

  if (loading) return <Skeleton className="h-80 w-full" />;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ClipboardCheck className="w-6 h-6 text-blue-600" /> Assignments & Final Projects
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Drag & drop files, attach GitHub repos, and track milestone grades.
          </p>
        </div>
        <div className="flex gap-2">
          {[
            { id: 'all', label: 'All' },
            { id: 'homework', label: 'Homework' },
            { id: 'project', label: 'Final Project' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                tab === t.id
                  ? 'bg-blue-700 text-white'
                  : 'bg-white border border-slate-200 text-slate-600 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-300'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <Card className="p-10 text-center space-y-2">
          <LottieAnimation name="empty-state" className="w-32 h-28 mx-auto" />
          <p className="text-sm text-slate-500">No assignments found.</p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((item) => {
            const status = item.submission?.status || 'pending';
            const canSubmit = status !== 'graded' && (!item.submission || item.allowResubmission || status === 'resubmission_requested');
            const dl = getDeadlineInfo(item.dueDate);

            return (
              <Card key={item._id} hover className="p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge tone="blue">{item.course?.title}</Badge>
                    <div className="flex items-center gap-2">
                      {item.isFinalProject && <Badge tone="slate">{item.milestoneStage.toUpperCase()}</Badge>}
                      <Badge tone={STATUS_TONE[status]}>{status.replace('_', ' ')}</Badge>
                    </div>
                  </div>
                  <h2 className="font-bold text-base text-slate-900 dark:text-white">{item.title}</h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{item.description}</p>
                  {(item.guidance || item.hints?.length > 0 || item.solutionMarkdown) && (
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => setOpenGuideId(openGuideId === item._id ? null : item._id)}
                        className="text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline"
                      >
                        {openGuideId === item._id ? 'Hide Guidance, Hints & Solution' : 'View Guidance, Hints & Solution'}
                      </button>
                      {openGuideId === item._id && (
                        <div className="mt-2 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs space-y-2">
                          {item.guidance && (
                            <p className="text-slate-700 dark:text-slate-200">
                              <strong>Guidance:</strong> {item.guidance}
                            </p>
                          )}
                          {item.hints?.length > 0 && (
                            <div>
                              <strong className="text-amber-700 dark:text-amber-300">Hints:</strong>
                              <ul className="list-disc pl-4 mt-1 space-y-0.5 text-slate-600 dark:text-slate-300">
                                {item.hints.map((h, i) => <li key={i}>{h}</li>)}
                              </ul>
                            </div>
                          )}
                          {item.solutionMarkdown && (
                            <div className="p-2.5 rounded-lg bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 text-emerald-900 dark:text-emerald-200 whitespace-pre-wrap font-mono text-[11px]">
                              {item.solutionMarkdown}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {item.submission?.status === 'graded' && (
                  <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 text-xs space-y-1.5">
                    <div className="font-bold text-emerald-800 dark:text-emerald-300">
                      Score: {item.submission.marks} / {item.maxMarks}
                    </div>
                    {item.submission.feedback && (
                      <p className="flex items-start gap-1.5"><MessageSquare className="w-3.5 h-3.5 mt-0.5 shrink-0" /> {item.submission.feedback}</p>
                    )}
                  </div>
                )}

                {item.submission && (
                  <div className="flex flex-wrap gap-3 text-xs text-blue-700 dark:text-blue-400">
                    {item.submission.githubUrl && (
                      <a href={item.submission.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
                        <GitBranch className="w-3.5 h-3.5" /> Repo <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    {item.submission.liveDemoUrl && (
                      <a href={item.submission.liveDemoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
                        <Globe className="w-3.5 h-3.5" /> Live Demo <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    {item.submission.fileName && <span className="text-slate-500">File: {item.submission.fileName}</span>}
                  </div>
                )}

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <Badge tone={dl.urgent}>
                    <Clock className="w-3 h-3" /> {dl.label}
                  </Badge>
                  {canSubmit && (
                    <Button size="sm" onClick={() => openModal(item)}>
                      {item.submission ? 'Resubmit' : 'Submit Work'}
                    </Button>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Drag & Drop Submission Modal */}
      {activeItem && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
          <Card className="w-full max-w-lg p-6 rounded-t-3xl sm:rounded-2xl space-y-4 max-h-[90dvh] overflow-y-auto">
            {submittedSuccess ? (
              <div className="py-8 text-center space-y-3">
                <LottieAnimation name="success-check" className="w-24 h-24 mx-auto" loop={false} />
                <p className="font-bold text-base">Work Submitted Successfully!</p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white">{activeItem.title}</h3>
                  <button onClick={() => setActiveItem(null)} className="p-1.5 text-slate-400">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <label
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragOver(true);
                    }}
                    onDragLeave={() => setDragOver(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setDragOver(false);
                      if (e.dataTransfer.files?.[0]) setFile(e.dataTransfer.files[0]);
                    }}
                    className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 border-dashed cursor-pointer transition-colors ${
                      dragOver
                        ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/30'
                        : 'border-slate-300 dark:border-slate-700 hover:border-blue-400'
                    }`}
                  >
                    <LottieAnimation name="upload" className="w-16 h-14" />
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-300 mt-1">
                      {file ? file.name : 'Drag & drop PDF/ZIP here or click to browse'}
                    </span>
                    <input type="file" className="hidden" onChange={(e) => setFile(e.target.files?.[0] || null)} />
                  </label>

                  {uploadPct > 0 && (
                    <div className="h-1.5 rounded-full bg-slate-200 overflow-hidden">
                      <div className="h-full bg-blue-600 transition-all" style={{ width: `${uploadPct}%` }} />
                    </div>
                  )}

                  <input
                    placeholder="GitHub Repository URL (optional)"
                    value={githubUrl}
                    onChange={(e) => setGithubUrl(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                  />
                  <input
                    placeholder="Live Demo URL (optional)"
                    value={liveDemoUrl}
                    onChange={(e) => setLiveDemoUrl(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                  />
                  <textarea
                    rows={3}
                    placeholder="Text answer or notes (optional)"
                    value={textAnswer}
                    onChange={(e) => setTextAnswer(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                  />
                  <input
                    placeholder="Short summary of your submission"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                  />
                  <Button type="submit" loading={submitting} className="w-full">
                    <Send className="w-4 h-4" /> Submit Assignment
                  </Button>
                </form>
              </>
            )}
          </Card>
        </div>
      )}
    </div>
  );
}

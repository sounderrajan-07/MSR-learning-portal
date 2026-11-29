import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import confetti from 'canvas-confetti';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Download,
  FileText,
  Search,
  Save,
  Copy,
  Check,
  AlertCircle,
  List,
  X,
  MessageCircle,
  Send,
  Languages,
  Code2,
  Sparkles,
  Presentation,
} from 'lucide-react';
import { api } from '../../services/api';
import { useAuthStore } from '../../store/authStore';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Skeleton } from '../../components/ui/Skeleton';
import { LessonVisualAid } from '../../components/student/LessonVisualAid';

function extractHeadings(markdown = '') {
  return markdown
    .split('\n')
    .filter((line) => /^#{1,3}\s+/.test(line))
    .map((line) => {
      const level = line.match(/^#+/)[0].length;
      const text = line.replace(/^#+\s+/, '').trim();
      const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      return { level, text, id };
    });
}

function getYouTubeEmbedUrl(url = '') {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
}

export default function LessonViewerPage() {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();
  const fetchMe = useAuthStore((s) => s.fetchMe);

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [note, setNote] = useState('');
  const [savingNote, setSavingNote] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedCode, setCopiedCode] = useState('');
  const [readProgress, setReadProgress] = useState(0);
  const [activeHeading, setActiveHeading] = useState('');
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [doubts, setDoubts] = useState([]);
  const [doubtInput, setDoubtInput] = useState('');
  const [postingDoubt, setPostingDoubt] = useState(false);
  const [activeTab, setActiveTab] = useState('notes');
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [downloadingPptx, setDownloadingPptx] = useState(false);

  const handleDownloadPdf = async () => {
    setDownloadingPdf(true);
    try {
      const res = await api.get(`/courses/${courseId}/lessons/${lessonId}/pdf`, { responseType: 'blob' });
      const url = URL.createObjectURL(res.data);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Day-${data?.lesson?.dayNumber || 1}-Study-Notes.pdf`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success('PDF downloaded!');
    } catch {
      toast.error('Unable to download PDF');
    } finally {
      setDownloadingPdf(false);
    }
  };

  const handleDownloadPptx = async () => {
    setDownloadingPptx(true);
    try {
      const res = await api.get(`/courses/${courseId}/lessons/${lessonId}/pptx`, { responseType: 'blob' });
      const url = URL.createObjectURL(res.data);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Day-${data?.lesson?.dayNumber || 1}-Presentation.pptx`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success('PPTX presentation downloaded!');
    } catch {
      toast.error('Unable to download PPTX');
    } finally {
      setDownloadingPptx(false);
    }
  };

  const loadDoubts = () =>
    api
      .get(`/courses/${courseId}/lessons/${lessonId}/doubts`)
      .then((res) => setDoubts(res.data.data.doubts || []))
      .catch(() => {});

  useEffect(() => {
    setLoading(true);
    setError('');
    setActiveTab('notes');
    api
      .get(`/courses/${courseId}/lessons/${lessonId}`)
      .then((res) => {
        setData(res.data.data);
        setNote(res.data.data.personalNote || '');
      })
      .catch((err) => setError(err.response?.data?.message || 'Unable to load lesson'))
      .finally(() => setLoading(false));
    loadDoubts();
  }, [courseId, lessonId]);

  const headings = useMemo(() => extractHeadings(data?.lesson?.contentMarkdown), [data]);

  // Reading progress bar + scroll-spy
  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.round((window.scrollY / docHeight) * 100)) : 0;
      setReadProgress(pct);

      for (let i = headings.length - 1; i >= 0; i--) {
        const el = document.getElementById(headings[i].id);
        if (el && el.getBoundingClientRect().top <= 140) {
          setActiveHeading(headings[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [headings]);

  // Keyboard ArrowLeft / ArrowRight navigation
  useEffect(() => {
    const onKey = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
      if (e.key === 'ArrowLeft' && data?.prevLesson) {
        navigate(`/student/courses/${courseId}/lessons/${data.prevLesson._id}`);
      } else if (e.key === 'ArrowRight' && data?.nextLesson) {
        navigate(`/student/courses/${courseId}/lessons/${data.nextLesson._id}`);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [data, courseId, navigate]);

  const handleToggleComplete = async () => {
    const res = await api.post(`/courses/${courseId}/lessons/${lessonId}/complete`);
    const { isCompleted, xpAwarded } = res.data.data;
    setData((prev) => ({ ...prev, isCompleted }));
    if (isCompleted) {
      confetti({ particleCount: 70, spread: 60, origin: { y: 0.7 } });
      toast.success(`Lesson complete! +${xpAwarded || 25} XP`);
      fetchMe();
    }
  };

  const handleToggleBookmark = async () => {
    const res = await api.post(`/courses/${courseId}/lessons/${lessonId}/bookmark`);
    setData((prev) => ({ ...prev, isBookmarked: res.data.data.isBookmarked }));
    toast.success(res.data.data.isBookmarked ? 'Lesson bookmarked' : 'Bookmark removed');
  };

  const handleSaveNote = async () => {
    setSavingNote(true);
    try {
      await api.put(`/courses/${courseId}/lessons/${lessonId}/notes`, { content: note });
      toast.success('Personal note saved!');
    } finally {
      setSavingNote(false);
    }
  };

  const copyCode = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(text);
    setTimeout(() => setCopiedCode(''), 1500);
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  if (error) {
    return (
      <Card className="p-8 text-center space-y-3">
        <AlertCircle className="w-10 h-10 text-rose-500 mx-auto" />
        <p className="text-sm text-rose-600 font-medium">{error}</p>
        <Link to={`/student/courses/${courseId}`} className="text-sm text-blue-700 hover:underline">
          ← Back to Course Roadmap
        </Link>
      </Card>
    );
  }

  const { lesson, prevLesson, nextLesson, isCompleted, isBookmarked } = data;
  const embedUrl = getYouTubeEmbedUrl(lesson.videoUrl);
  const searchMatches = searchQuery.trim()
    ? lesson.contentMarkdown.split('\n').filter((line) => line.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 5)
    : [];

  return (
    <div className="space-y-6">
      {/* Top Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-slate-200/50 dark:bg-slate-800 print:hidden">
        <div
          className="h-full bg-gradient-to-r from-blue-600 to-sky-400 transition-all duration-150"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link
          to={`/student/courses/${courseId}`}
          className="inline-flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-300 hover:text-blue-700"
        >
          <ArrowLeft className="w-4 h-4" /> Course Roadmap
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleToggleBookmark}>
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-blue-600 text-blue-600' : ''}`} />
            {isBookmarked ? 'Bookmarked' : 'Bookmark'}
          </Button>
          <Button variant="outline" size="sm" onClick={() => window.print()}>
            <Download className="w-4 h-4" /> PDF
          </Button>
          <Button variant={isCompleted ? 'secondary' : 'primary'} size="sm" onClick={handleToggleComplete}>
            <CheckCircle2 className="w-4 h-4" />
            {isCompleted ? 'Completed' : 'Mark Complete'}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-6">
          <Card className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <Badge tone="blue">Day {lesson.dayNumber}</Badge>
              <Badge tone="slate">{lesson.module?.title}</Badge>
              <span className="text-xs text-slate-500 flex items-center gap-1 ml-auto">
                <Clock className="w-3.5 h-3.5" /> {lesson.estimatedMinutes} min read
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-4">{lesson.title}</h1>

            <LessonVisualAid dayNumber={lesson.dayNumber} title={lesson.title} />

            {/* Separate Space Tabs: English Notes | Tamil Notes | Practice Programs | Key Takeaways | PPT & PDF */}
            <div className="flex flex-wrap gap-2 mb-6 pb-4 border-b border-slate-100 dark:border-slate-800 print:hidden">
              {[
                { id: 'notes', label: 'Notes (English)', icon: FileText },
                { id: 'tamil', label: 'தமிழ் (Tamil Notes)', icon: Languages },
                { id: 'practice', label: `Practice Programs (${lesson.practicePrograms?.length || 0})`, icon: Code2 },
                { id: 'takeaways', label: `Key Takeaways (${lesson.keyTakeaways?.length || 0})`, icon: Sparkles },
                { id: 'resources', label: 'PPT & PDF', icon: Presentation },
              ].map((t) => {
                const Icon = t.icon;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveTab(t.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors ${
                      activeTab === t.id
                        ? 'bg-blue-700 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" /> {t.label}
                  </button>
                );
              })}
            </div>

            {embedUrl && activeTab === 'notes' && (
              <div className="aspect-video rounded-2xl overflow-hidden mb-6 border border-slate-200 dark:border-slate-800">
                <iframe src={embedUrl} title={lesson.title} className="w-full h-full" allowFullScreen />
              </div>
            )}

            {activeTab === 'tamil' && (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-900/50 text-xs text-amber-900 dark:text-amber-200">
                  <strong>தமிழ் விளக்கம் (Dedicated Tamil Space):</strong> எளிய தமிழில் இன்றைய பாடத்தின் முக்கியக் கருத்துகள்.
                </div>
                <article className="prose prose-slate dark:prose-invert max-w-none text-sm sm:text-base leading-8">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {lesson.tamilNotesMarkdown || 'தமிழ் குறிப்புகள் விரைவில் சேர்க்கப்படும்.'}
                  </ReactMarkdown>
                </article>
              </div>
            )}

            {activeTab === 'practice' && (
              <div className="space-y-4">
                {(lesson.practicePrograms || []).length === 0 ? (
                  <p className="text-sm text-slate-500">No practice programs added for this day yet.</p>
                ) : (
                  lesson.practicePrograms.map((prog, idx) => (
                    <div key={idx} className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-900/40 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-bold text-sm text-slate-900 dark:text-white">{prog.title}</h3>
                        <Badge tone="blue">{prog.language || 'code'}</Badge>
                      </div>
                      <div className="relative rounded-xl overflow-hidden bg-slate-900 text-slate-100">
                        <button
                          type="button"
                          onClick={() => copyCode(prog.code)}
                          className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs flex items-center gap-1"
                        >
                          {copiedCode === prog.code ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                        <pre className="p-4 overflow-x-auto text-xs font-mono leading-6"><code>{prog.code}</code></pre>
                      </div>
                      {prog.expectedOutput && (
                        <div className="p-3 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 text-xs text-emerald-900 dark:text-emerald-200">
                          <strong>Expected Output:</strong> {prog.expectedOutput}
                        </div>
                      )}
                      {prog.explanation && (
                        <p className="text-xs text-slate-600 dark:text-slate-300">{prog.explanation}</p>
                      )}
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'takeaways' && (
              <div className="space-y-3">
                {(lesson.keyTakeaways || []).length === 0 ? (
                  <p className="text-sm text-slate-500">No key takeaways listed yet.</p>
                ) : (
                  lesson.keyTakeaways.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-blue-50/60 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/50">
                      <span className="w-6 h-6 rounded-full bg-blue-700 text-white text-xs font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <p className="text-sm text-slate-800 dark:text-slate-200">{item}</p>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'resources' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
                  <div className="flex items-center gap-2 font-bold text-sm text-slate-900 dark:text-white">
                    <FileText className="w-4 h-4 text-red-600" /> Study Notes PDF
                  </div>
                  <p className="text-xs text-slate-500">Download today&apos;s formatted English notes, takeaways, and practice programs as PDF.</p>
                  <Button size="sm" onClick={handleDownloadPdf} disabled={downloadingPdf}>
                    <Download className="w-4 h-4" /> {downloadingPdf ? 'Generating PDF...' : 'Download Notes PDF'}
                  </Button>
                </div>
                <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
                  <div className="flex items-center gap-2 font-bold text-sm text-slate-900 dark:text-white">
                    <Presentation className="w-4 h-4 text-blue-600" /> Classroom PPT (.pptx)
                  </div>
                  <p className="text-xs text-slate-500">
                    Download the 16:9 PowerPoint presentation deck for Day {lesson.dayNumber} with slides, code snippets, and takeaways.
                  </p>
                  <Button size="sm" onClick={handleDownloadPptx} disabled={downloadingPptx}>
                    <Download className="w-4 h-4" /> {downloadingPptx ? 'Generating PPTX...' : 'Download PPT (.pptx)'}
                  </Button>
                </div>
              </div>
            )}

            {activeTab === 'notes' && (
            <article className="prose prose-slate dark:prose-invert max-w-none">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  h1: ({ children }) => {
                    const id = String(children).toLowerCase().replace(/[^a-z0-9]+/g, '-');
                    return <h1 id={id} className="text-2xl font-bold mt-6 mb-3 text-slate-900 dark:text-white scroll-mt-20">{children}</h1>;
                  },
                  h2: ({ children }) => {
                    const id = String(children).toLowerCase().replace(/[^a-z0-9]+/g, '-');
                    return <h2 id={id} className="text-xl font-bold mt-6 mb-2.5 text-slate-900 dark:text-white scroll-mt-20">{children}</h2>;
                  },
                  p: ({ children }) => <p className="text-sm sm:text-base leading-7 text-slate-700 dark:text-slate-300 mb-4">{children}</p>,
                  ul: ({ children }) => <ul className="list-disc pl-6 space-y-1.5 text-sm sm:text-base text-slate-700 dark:text-slate-300 mb-4">{children}</ul>,
                  ol: ({ children }) => <ol className="list-decimal pl-6 space-y-1.5 text-sm sm:text-base text-slate-700 dark:text-slate-300 mb-4">{children}</ol>,
                  blockquote: ({ children }) => (
                    <div className="my-4 p-4 rounded-xl border-l-4 border-blue-600 bg-blue-50/70 dark:bg-blue-950/30 text-sm text-slate-700 dark:text-slate-200">
                      {children}
                    </div>
                  ),
                  code: ({ inline, className, children }) => {
                    const text = String(children).replace(/\n$/, '');
                    if (inline || !className) {
                      return (
                        <code className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-blue-700 dark:text-blue-300 text-xs font-mono">
                          {children}
                        </code>
                      );
                    }
                    return (
                      <div className="relative my-4 rounded-xl overflow-hidden bg-slate-900 text-slate-100">
                        <button
                          type="button"
                          onClick={() => copyCode(text)}
                          aria-label="Copy code"
                          className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs flex items-center gap-1"
                        >
                          {copiedCode === text ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                        <pre className="p-4 overflow-x-auto text-xs sm:text-sm font-mono leading-6">
                          <code>{text}</code>
                        </pre>
                      </div>
                    );
                  },
                }}
              >
                {lesson.contentMarkdown}
              </ReactMarkdown>
            </article>
            )}
          </Card>

          <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
            {prevLesson ? (
              <Link to={`/student/courses/${courseId}/lessons/${prevLesson._id}`}>
                <Button variant="outline" size="md">
                  <ArrowLeft className="w-4 h-4" /> Day {prevLesson.dayNumber}
                </Button>
              </Link>
            ) : <div />}
            {nextLesson && (
              <Link to={`/student/courses/${courseId}/lessons/${nextLesson._id}`}>
                <Button size="md">
                  Day {nextLesson.dayNumber}: {nextLesson.title} <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            )}
          </div>

          {/* Doubt & Instructor Q&A Thread */}
          <Card className="p-6 space-y-4 print:hidden">
            <h2 className="font-bold text-base flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-blue-600" /> Lesson Doubts & Instructor Q&A ({doubts.length})
            </h2>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (!doubtInput.trim()) return;
                setPostingDoubt(true);
                try {
                  await api.post(`/courses/${courseId}/lessons/${lessonId}/doubts`, { question: doubtInput });
                  setDoubtInput('');
                  toast.success('Doubt posted! Instructor notified.');
                  loadDoubts();
                } finally {
                  setPostingDoubt(false);
                }
              }}
              className="flex gap-2"
            >
              <input
                value={doubtInput}
                onChange={(e) => setDoubtInput(e.target.value)}
                placeholder="Stuck on something in this lesson? Ask the instructor..."
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
              />
              <Button type="submit" size="sm" loading={postingDoubt}>
                <Send className="w-3.5 h-3.5" /> Ask
              </Button>
            </form>
            <div className="space-y-3">
              {doubts.map((d) => (
                <div key={d._id} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">{d.student?.name || 'Student'}</span>
                    <Badge tone={d.status === 'answered' ? 'green' : 'amber'}>{d.status}</Badge>
                  </div>
                  <p className="text-slate-700 dark:text-slate-200">{d.question}</p>
                  {(d.replies || []).map((r, i) => (
                    <div key={i} className="pl-3 border-l-2 border-blue-500 text-slate-600 dark:text-slate-300">
                      <strong>{r.author?.name || 'Instructor'}:</strong> {r.message}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Desktop Sidebar: Search, Scroll-Spy TOC, Personal Notes */}
        <div className="lg:col-span-4 space-y-5 print:hidden lg:sticky lg:top-20">
          <Card className="p-4">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search within lesson..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
              />
            </div>
            {searchMatches.length > 0 && (
              <div className="mt-3 space-y-1.5 text-xs">
                {searchMatches.map((m, i) => (
                  <p key={i} className="p-2 rounded-lg bg-blue-50/60 dark:bg-slate-800 truncate">{m}</p>
                ))}
              </div>
            )}
          </Card>

          {headings.length > 0 && (
            <Card className="hidden lg:block p-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">Table of Contents</h3>
              <ul className="space-y-1.5 text-xs">
                {headings.map((h, idx) => (
                  <li key={idx} style={{ paddingLeft: `${(h.level - 1) * 10}px` }}>
                    <a
                      href={`#${h.id}`}
                      className={`block py-1 transition-colors ${
                        activeHeading === h.id
                          ? 'text-blue-700 dark:text-blue-400 font-bold'
                          : 'text-slate-600 dark:text-slate-300 hover:text-blue-700'
                      }`}
                    >
                      {h.text}
                    </a>
                  </li>
                ))}
              </ul>
            </Card>
          )}

          <Card className="p-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5 mb-2">
              <FileText className="w-3.5 h-3.5 text-blue-600" /> Personal Notes
            </h3>
            <textarea
              rows={5}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Write your key takeaways..."
              className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs mb-3"
            />
            <Button size="sm" onClick={handleSaveNote} loading={savingNote} className="w-full">
              <Save className="w-3.5 h-3.5" /> Save Note
            </Button>
          </Card>
        </div>
      </div>

      {/* Mobile Floating TOC Trigger + Bottom Sheet */}
      {headings.length > 0 && (
        <>
          <button
            onClick={() => setMobileTocOpen(true)}
            className="lg:hidden fixed bottom-20 left-4 z-30 px-3.5 py-2.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-lg text-xs font-semibold flex items-center gap-1.5"
          >
            <List className="w-4 h-4 text-blue-600" /> Contents
          </button>

          <AnimatePresence>
            {mobileTocOpen && (
              <div className="fixed inset-0 z-50 lg:hidden flex items-end">
                <div className="fixed inset-0 bg-slate-900/50" onClick={() => setMobileTocOpen(false)} />
                <motion.div
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  exit={{ y: '100%' }}
                  className="relative w-full bg-white dark:bg-slate-900 rounded-t-3xl p-6 z-10 max-h-[65dvh] overflow-y-auto"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-bold text-sm">Table of Contents</span>
                    <button onClick={() => setMobileTocOpen(false)} className="p-1.5">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <ul className="space-y-2 text-sm">
                    {headings.map((h, idx) => (
                      <li key={idx} style={{ paddingLeft: `${(h.level - 1) * 12}px` }}>
                        <a
                          href={`#${h.id}`}
                          onClick={() => setMobileTocOpen(false)}
                          className="block py-1.5 text-slate-700 dark:text-slate-200"
                        >
                          {h.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </>
      )}
    </div>
  );
}

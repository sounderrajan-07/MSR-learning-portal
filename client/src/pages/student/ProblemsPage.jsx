import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import confetti from 'canvas-confetti';
import toast from 'react-hot-toast';
import { ArrowLeft, CheckCircle2, Lightbulb, Lock, Play, Search, Send, XCircle } from 'lucide-react';
import { api } from '../../services/api';
import { useAuthStore } from '../../store/authStore';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Skeleton } from '../../components/ui/Skeleton';

const DIFF_TONE = { easy: 'green', medium: 'amber', hard: 'red' };

export default function ProblemsPage() {
  const { courseId } = useParams();
  const fetchMe = useAuthStore((s) => s.fetchMe);

  const [problems, setProblems] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [diffFilter, setDiffFilter] = useState('all');
  const [mobileTab, setMobileTab] = useState('problem'); // problem | code | output

  const [language, setLanguage] = useState('javascript');
  const [code, setCode] = useState('');
  const [selectedMcq, setSelectedMcq] = useState(null);
  const [shortAnswer, setShortAnswer] = useState('');
  const [revealedHints, setRevealedHints] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [runningSample, setRunningSample] = useState(false);
  const [sampleOutput, setSampleOutput] = useState(null);
  const [result, setResult] = useState(null);

  const loadList = async () => {
    const res = await api.get(`/courses/${courseId}/problems`);
    const list = res.data.data.problems || [];
    setProblems(list);
    if (!selectedId && list.length > 0) setSelectedId(list[0]._id);
  };

  useEffect(() => {
    loadList().finally(() => setLoading(false));
  }, [courseId]);

  useEffect(() => {
    if (!selectedId) return;
    setResult(null);
    setSampleOutput(null);
    setRevealedHints(0);
    setSelectedMcq(null);
    setShortAnswer('');
    api.get(`/courses/${courseId}/problems/${selectedId}`).then((res) => {
      const p = res.data.data.problem;
      setDetail(res.data.data);
      const langs = Object.keys(p.starterCode || {}).filter((k) => p.starterCode[k]);
      const defaultLang = langs[0] || 'javascript';
      setLanguage(defaultLang);
      setCode(p.starterCode?.[defaultLang] || '// Write your solution\n');
    });
  }, [courseId, selectedId]);

  const handleRunSample = async () => {
    if (!p) return;
    setRunningSample(true);
    setSampleOutput(null);
    try {
      const sampleStdin = p.testCases?.[0]?.input || '';
      const res = await api.post('/playground/run', { language, code, stdin: sampleStdin });
      setSampleOutput(res.data.data);
      setMobileTab('output');
    } catch {
      toast.error('Sample execution failed');
    } finally {
      setRunningSample(false);
    }
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const res = await api.post(`/courses/${courseId}/problems/${selectedId}/submit`, {
        language,
        code,
        selectedOptionIndex: selectedMcq,
        shortAnswerText: shortAnswer,
      });
      const { submission, xpAwarded } = res.data.data;
      setResult(submission);
      setMobileTab('output');
      if (submission.status === 'accepted') {
        confetti({ particleCount: 60, spread: 55, origin: { y: 0.75 } });
        toast.success(`Accepted! ${xpAwarded ? `+${xpAwarded} XP` : ''}`);
        fetchMe();
      } else {
        toast.error('Some test cases did not pass.');
      }
      await loadList();
      const refreshed = await api.get(`/courses/${courseId}/problems/${selectedId}`);
      setDetail(refreshed.data.data);
    } finally {
      setSubmitting(false);
    }
  };

  const filtered = problems.filter((p) => {
    const matchesDiff = diffFilter === 'all' || p.difficulty === diffFilter;
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
    return matchesDiff && matchesSearch;
  });

  if (loading) return <Skeleton className="h-96 w-full" />;
  const p = detail?.problem;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link to={`/student/courses/${courseId}`} className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-blue-700">
          <ArrowLeft className="w-4 h-4" /> Back to Roadmap
        </Link>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search problems..."
              className="pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
            />
          </div>
          <select
            value={diffFilter}
            onChange={(e) => setDiffFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
          >
            <option value="all">All</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>
      </div>

      {/* Mobile Problem | Code | Output Tabs */}
      <div className="xl:hidden grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-slate-200/70 dark:bg-slate-800">
        {['problem', 'code', 'output'].map((tab) => (
          <button
            key={tab}
            onClick={() => setMobileTab(tab)}
            className={`py-2 rounded-xl text-xs font-bold capitalize transition-colors ${
              mobileTab === tab ? 'bg-white dark:bg-slate-900 text-blue-700 shadow-xs' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <Card className="lg:col-span-3 p-3 space-y-2">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 px-2 py-1">
            Problems ({filtered.length})
          </h2>
          {filtered.map((item) => (
            <button
              key={item._id}
              onClick={() => setSelectedId(item._id)}
              className={`w-full text-left p-3 rounded-xl border transition-colors ${
                selectedId === item._id
                  ? 'bg-blue-50 border-blue-200 dark:bg-blue-950/50 dark:border-blue-800'
                  : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <Badge tone={DIFF_TONE[item.difficulty]}>{item.difficulty}</Badge>
                {item.status === 'solved' && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
              </div>
              <p className="text-xs font-semibold text-slate-900 dark:text-white">{item.title}</p>
            </button>
          ))}
        </Card>

        {p && (
          <div className="lg:col-span-9 grid grid-cols-1 xl:grid-cols-2 gap-4">
            <Card className={`p-6 space-y-5 max-h-[680px] overflow-y-auto ${mobileTab === 'problem' ? 'block' : 'hidden xl:block'}`}>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Badge tone={DIFF_TONE[p.difficulty]}>{p.difficulty}</Badge>
                  <Badge tone="blue">{p.type.toUpperCase()}</Badge>
                  <span className="text-xs text-slate-500 ml-auto">+{p.xpReward} XP</span>
                </div>
                <h1 className="text-xl font-bold text-slate-900 dark:text-white">{p.title}</h1>
              </div>

              <p className="text-sm text-slate-700 dark:text-slate-300 leading-6">{p.description}</p>

              {p.examples?.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase text-slate-500">Examples</h3>
                  {p.examples.map((ex, i) => (
                    <div key={i} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs font-mono space-y-1">
                      <div><strong>Input:</strong> {ex.input}</div>
                      <div><strong>Output:</strong> {ex.output}</div>
                    </div>
                  ))}
                </div>
              )}

              {p.hints?.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold uppercase text-slate-500 flex items-center gap-1">
                      <Lightbulb className="w-3.5 h-3.5 text-amber-500" /> Hints ({revealedHints}/{p.hints.length})
                    </h3>
                    {revealedHints < p.hints.length && (
                      <Button variant="ghost" size="sm" onClick={() => setRevealedHints((h) => h + 1)}>
                        Reveal Hint
                      </Button>
                    )}
                  </div>
                  {p.hints.slice(0, revealedHints).map((hint, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 text-xs">{hint}</div>
                  ))}
                </div>
              )}

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                <h3 className="text-xs font-bold uppercase text-slate-500 mb-2 flex items-center gap-1.5">
                  {p.solutionLocked && <Lock className="w-3.5 h-3.5" />} Solution
                </h3>
                {p.solutionLocked ? (
                  <p className="text-xs text-slate-500">Submit at least one attempt to unlock the official solution.</p>
                ) : (
                  <div className="p-3 rounded-xl bg-blue-50/60 dark:bg-slate-800 text-xs">{p.solutionExplanation}</div>
                )}
              </div>
            </Card>

            <Card className={`p-5 flex flex-col justify-between space-y-4 ${mobileTab !== 'problem' ? 'block' : 'hidden xl:flex'}`}>
              <div className={mobileTab === 'output' ? 'hidden xl:block' : 'block'}>
                {p.type === 'mcq' ? (
                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold">Select the correct option:</h3>
                    {p.options.map((opt, idx) => (
                      <label
                        key={idx}
                        className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer text-sm ${
                          selectedMcq === idx ? 'border-blue-600 bg-blue-50/60' : 'border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        <input type="radio" name="mcq" checked={selectedMcq === idx} onChange={() => setSelectedMcq(idx)} />
                        <span>{opt}</span>
                      </label>
                    ))}
                  </div>
                ) : p.type === 'short_answer' ? (
                  <textarea
                    rows={8}
                    value={shortAnswer}
                    onChange={(e) => setShortAnswer(e.target.value)}
                    placeholder="Write a clear explanation..."
                    className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                  />
                ) : (
                  <div className="space-y-3">
                    <select
                      value={language}
                      onChange={(e) => {
                        setLanguage(e.target.value);
                        setCode(p.starterCode?.[e.target.value] || '');
                      }}
                      className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium"
                    >
                      <option value="javascript">JavaScript</option>
                      <option value="python">Python</option>
                      <option value="c">C</option>
                      <option value="cpp">C++</option>
                    </select>
                    <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700">
                      <Editor
                        height="340px"
                        language={language}
                        theme="vs-dark"
                        value={code}
                        onChange={(v = '') => setCode(v)}
                        options={{ minimap: { enabled: false }, fontSize: 13 }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {result && (
                <div
                  className={`p-3.5 rounded-xl text-xs border flex items-start gap-2.5 ${
                    result.status === 'accepted'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-200'
                      : 'bg-rose-50 border-rose-200 text-rose-800 dark:bg-rose-950/30 dark:text-rose-200'
                  }`}
                >
                  {result.status === 'accepted' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <div className="font-bold uppercase">
                      {result.status.replace('_', ' ')} ({result.passedTestCases}/{result.totalTestCases} passed)
                    </div>
                    {result.stdout && <div className="font-mono mt-1">{result.stdout}</div>}
                    {result.stderr && <div className="font-mono text-rose-600 mt-1">{result.stderr}</div>}
                  </div>
                </div>
              )}

              {sampleOutput && (
                <div className="p-3 rounded-xl bg-slate-900 text-slate-100 text-xs font-mono space-y-1">
                  <div className="text-sky-400 font-bold">Sample Run ({sampleOutput.executionTimeMs}ms):</div>
                  {sampleOutput.stdout && <div>stdout: {sampleOutput.stdout}</div>}
                  {sampleOutput.stderr && <div className="text-rose-400">stderr: {sampleOutput.stderr}</div>}
                </div>
              )}

              <div className="flex gap-2">
                {p.type === 'coding' && (
                  <Button variant="outline" onClick={handleRunSample} loading={runningSample} className="flex-1">
                    <Play className="w-4 h-4" /> Run Sample
                  </Button>
                )}
                <Button onClick={handleSubmit} loading={submitting} className="flex-1">
                  <Send className="w-4 h-4" /> Submit Solution
                </Button>
              </div>

              {detail?.submissions?.length > 0 && (
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
                  <p className="text-[11px] font-bold uppercase text-slate-500">Recent Attempts</p>
                  <div className="max-h-28 overflow-y-auto space-y-1 text-xs">
                    {detail.submissions.slice(0, 4).map((sub) => (
                      <div key={sub._id} className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800">
                        <Badge tone={sub.status === 'accepted' ? 'green' : 'red'}>{sub.status.replace('_', ' ')}</Badge>
                        <span className="text-slate-400">{sub.language} · {new Date(sub.createdAt).toLocaleDateString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}

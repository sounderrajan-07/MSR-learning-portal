import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ClipboardList, Send } from 'lucide-react';
import { api } from '../../services/api';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Skeleton } from '../../components/ui/Skeleton';

export default function QuizzesPage() {
  const { courseId } = useParams();
  const [data, setData] = useState({ quizzes: [], attempts: [] });
  const [loading, setLoading] = useState(true);
  const [answers, setAnswers] = useState({});
  const [submittingId, setSubmittingId] = useState(null);
  const [openHints, setOpenHints] = useState({});
  const [showSolutions, setShowSolutions] = useState({});

  const loadQuizzes = () =>
    api.get(`/courses/${courseId}/quizzes`).then((res) => setData(res.data.data));

  useEffect(() => {
    loadQuizzes().finally(() => setLoading(false));
  }, [courseId]);

  const handleSubmit = async (quizId) => {
    setSubmittingId(quizId);
    try {
      const quizAnswers = answers[quizId] || [];
      await api.post(`/courses/${courseId}/quizzes/${quizId}/submit`, { answers: quizAnswers });
      await loadQuizzes();
    } finally {
      setSubmittingId(null);
    }
  };

  if (loading) return <Skeleton className="h-72 w-full" />;

  return (
    <div className="space-y-6 max-w-4xl">
      <Link to={`/student/courses/${courseId}`} className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-blue-700">
        <ArrowLeft className="w-4 h-4" /> Back to Roadmap
      </Link>

      <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
        <ClipboardList className="w-6 h-6 text-blue-600" /> Module Quizzes
      </h1>

      {data.quizzes.length === 0 ? (
        <Card className="p-8 text-center text-sm text-slate-500">No quizzes available yet.</Card>
      ) : (
        data.quizzes.map((quiz) => {
          const pastAttempts = data.attempts.filter((a) => String(a.quiz) === String(quiz._id));
          const quizAns = answers[quiz._id] || [];
          return (
            <Card key={quiz._id} className="p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h2 className="font-bold text-lg text-slate-900 dark:text-white">{quiz.title}</h2>
                  <p className="text-xs text-slate-500">
                    {quiz.questions.length} questions · Pass: {quiz.passingScorePercent}%
                  </p>
                </div>
                {pastAttempts[0] && (
                  <Badge tone={pastAttempts[0].passed ? 'green' : 'amber'}>
                    Last Score: {pastAttempts[0].percent}% ({pastAttempts[0].score}/{pastAttempts[0].totalQuestions})
                  </Badge>
                )}
              </div>

              {quiz.guidance && (
                <div className="p-3.5 rounded-xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200/80 dark:border-blue-900 text-xs text-blue-900 dark:text-blue-200">
                  <strong>Guidance:</strong> {quiz.guidance}
                </div>
              )}

              <div className="space-y-5">
                {quiz.questions.map((q, qIdx) => {
                  const hintKey = `${quiz._id}-${qIdx}`;
                  const showSol = Boolean(showSolutions[quiz._id]);
                  return (
                    <div key={qIdx} className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                          {qIdx + 1}. {q.question}
                        </p>
                        <button
                          type="button"
                          onClick={() => setOpenHints((p) => ({ ...p, [hintKey]: !p[hintKey] }))}
                          className="shrink-0 text-[11px] font-semibold text-amber-600 hover:underline"
                        >
                          {openHints[hintKey] ? 'Hide Hint' : 'Hint'}
                        </button>
                      </div>
                      {openHints[hintKey] && (
                        <p className="p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 text-xs text-amber-900 dark:text-amber-200">
                          Hint: {q.hint || q.explanation || 'Review the day notes before selecting.'}
                        </p>
                      )}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.options.map((opt, oIdx) => (
                          <label
                            key={oIdx}
                            className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs cursor-pointer ${
                              showSol && q.correctIndex === oIdx
                                ? 'border-emerald-600 bg-emerald-50/80 dark:bg-emerald-950/40'
                                : quizAns[qIdx] === oIdx
                                  ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/40'
                                  : 'border-slate-200 dark:border-slate-700'
                            }`}
                          >
                            <input
                              type="radio"
                              name={`q-${quiz._id}-${qIdx}`}
                              checked={quizAns[qIdx] === oIdx}
                              onChange={() => {
                                const next = [...quizAns];
                                next[qIdx] = oIdx;
                                setAnswers((prev) => ({ ...prev, [quiz._id]: next }));
                              }}
                            />
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>
                      {showSol && q.explanation && (
                        <p className="p-2.5 rounded-lg bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 text-xs text-emerald-900 dark:text-emerald-200">
                          <strong>Solution:</strong> {q.options[q.correctIndex]} — {q.explanation}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Button onClick={() => handleSubmit(quiz._id)} disabled={submittingId === quiz._id}>
                  <Send className="w-4 h-4" />
                  {submittingId === quiz._id ? 'Submitting...' : 'Submit Quiz'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowSolutions((p) => ({ ...p, [quiz._id]: !p[quiz._id] }))}
                >
                  {showSolutions[quiz._id] ? 'Hide Solutions' : 'Show Solutions & Explanations'}
                </Button>
              </div>

              {pastAttempts.length > 0 && (
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                  <p className="text-xs font-semibold text-slate-500 mb-2">Attempt History</p>
                  <div className="flex flex-wrap gap-2">
                    {pastAttempts.map((a) => (
                      <Badge key={a._id} tone={a.passed ? 'green' : 'red'}>
                        <CheckCircle2 className="w-3 h-3" /> {a.percent}% on {new Date(a.createdAt).toLocaleDateString()}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          );
        })
      )}
    </div>
  );
}

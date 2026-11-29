import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  CircleDot,
  Lock,
  Clock,
  BookOpen,
  Code2,
  ClipboardCheck,
  ArrowLeft,
  AlertCircle,
  Sparkles,
  Award,
  Play,
  Target,
} from 'lucide-react';
import { api } from '../../services/api';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Skeleton } from '../../components/ui/Skeleton';
import { ProgressRing } from '../../components/ui/ProgressRing';

export default function CourseRoadmapPage() {
  const { courseId } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('pathway'); // pathway | outcomes
  const [hoveredLessonId, setHoveredLessonId] = useState(null);

  useEffect(() => {
    api
      .get(`/courses/${courseId}/content`)
      .then((res) => setData(res.data.data))
      .catch((err) => setError(err.response?.data?.message || 'Access denied or failed to load course'))
      .finally(() => setLoading(false));
  }, [courseId]);

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-80 w-full" />
      </div>
    );
  }

  if (error) {
    return (
      <Card className="p-8 text-center space-y-3">
        <AlertCircle className="w-10 h-10 text-rose-500 mx-auto" />
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Course Access Restricted</h2>
        <p className="text-sm text-slate-500">{error}</p>
        <Link to="/student/courses" className="inline-block text-sm font-semibold text-blue-700 hover:underline">
          ← Back to My Courses
        </Link>
      </Card>
    );
  }

  const { course, modules, lessons, problems, assignments, progress } = data;
  const completedSet = new Set((progress?.completedLessons || []).map(String));
  const firstIncompleteIndex = lessons.findIndex((l) => !completedSet.has(String(l._id)));
  const activeLesson = lessons[firstIncompleteIndex >= 0 ? firstIncompleteIndex : 0];

  return (
    <div className="space-y-6">
      <Link to="/student/courses" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-blue-700">
        <ArrowLeft className="w-4 h-4" /> Back to My Courses
      </Link>

      {/* Hero Course Banner */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-800 via-blue-700 to-indigo-800 text-white p-6 sm:p-8 shadow-xl shadow-blue-900/15"
      >
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="blue" className="bg-white/15 text-white border-white/25">{course.level}</Badge>
              <Badge tone="blue" className="bg-white/15 text-white border-white/25">{course.duration}</Badge>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{course.title}</h1>
            <p className="text-sm text-blue-100 leading-relaxed">{course.description}</p>

            <div className="flex flex-wrap gap-2.5 pt-2">
              {activeLesson && (
                <Link to={`/student/courses/${courseId}/lessons/${activeLesson._id}`}>
                  <Button variant="secondary" size="sm">
                    <Play className="w-4 h-4" />
                    {firstIncompleteIndex >= 0 ? `Resume Day ${activeLesson.dayNumber}` : 'Review Day 1'}
                  </Button>
                </Link>
              )}
              <Link to={`/student/courses/${courseId}/problems`}>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 min-h-[38px] px-4 py-1.5 rounded-xl text-xs font-semibold bg-white/15 hover:bg-white/25 text-white border border-white/30 transition-colors"
                >
                  <Code2 className="w-4 h-4" /> {problems.length} Practice Problems
                </button>
              </Link>
              <Link to={`/student/courses/${courseId}/quizzes`}>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 min-h-[38px] px-4 py-1.5 rounded-xl text-xs font-semibold bg-white/15 hover:bg-white/25 text-white border border-white/30 transition-colors"
                >
                  <ClipboardCheck className="w-4 h-4" /> Module Quizzes
                </button>
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white/10 backdrop-blur rounded-2xl p-4 border border-white/15 shrink-0">
            <ProgressRing percent={progress?.completionPercent || 0} size={84} light />
            <div className="text-xs space-y-1">
              <p className="font-bold text-white">Pathway Progress</p>
              <p className="text-blue-100">{completedSet.size} / {lessons.length} lessons</p>
              <p className="text-blue-100">{assignments.length} assignments</p>
              {(progress?.completionPercent || 0) >= 100 && (
                <button
                  onClick={async () => {
                    const res = await api.post(`/courses/${courseId}/certificate/claim`);
                    const vid = res.data.data.certificate.verificationId;
                    window.open(`/api/v1/certificates/${vid}/pdf`, '_blank');
                  }}
                  className="mt-1 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-500 text-white font-semibold hover:bg-emerald-400"
                >
                  <Award className="w-3.5 h-3.5" /> Claim Certificate
                </button>
              )}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-2">
        <button
          onClick={() => setActiveTab('pathway')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'pathway'
              ? 'bg-blue-700 text-white shadow-sm'
              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 inline mr-1.5" /> Interactive Pathway Map
        </button>
        <button
          onClick={() => setActiveTab('outcomes')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'outcomes'
              ? 'bg-blue-700 text-white shadow-sm'
              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
          }`}
        >
          <Target className="w-3.5 h-3.5 inline mr-1.5" /> Syllabus & Outcomes
        </button>
      </div>

      {activeTab === 'outcomes' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-6 space-y-3">
            <h3 className="font-bold text-base">Learning Outcomes</h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {(course.outcomes || []).map((o, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" /> {o}
                </li>
              ))}
            </ul>
          </Card>
          <Card className="p-6 space-y-3">
            <h3 className="font-bold text-base">Roadmap Phases & Prerequisites</h3>
            <div className="flex flex-wrap gap-2">
              {(course.roadmapSummary || []).map((r, i) => (
                <Badge key={i} tone="blue">{i + 1}. {r}</Badge>
              ))}
            </div>
            <p className="text-xs text-slate-500 pt-2">
              Prerequisites: {(course.prerequisites || ['None']).join(', ')}
            </p>
          </Card>
        </div>
      ) : (
        /* Winding Interactive Game-Map Pathway */
        <div className="space-y-8">
          {modules.map((mod) => {
            const modLessons = lessons.filter((l) => String(l.module) === String(mod._id));
            const modCompleted = modLessons.filter((l) => completedSet.has(String(l._id))).length;
            const modPct = modLessons.length > 0 ? Math.round((modCompleted / modLessons.length) * 100) : 0;

            return (
              <Card key={mod._id} className="p-6 sm:p-8 bg-tech-grid overflow-hidden">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-8 border-b border-slate-200/70 dark:border-slate-800">
                  <div>
                    <Badge tone="blue" className="mb-1.5">Week {mod.weekNumber} · {modPct}% Complete</Badge>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">{mod.title}</h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{mod.description}</p>
                  </div>
                  <div className="w-full sm:w-44">
                    <div className="h-2.5 rounded-full bg-blue-100 dark:bg-slate-800 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${modPct}%` }}
                        transition={{ duration: 0.7 }}
                        className="h-full bg-gradient-to-r from-blue-600 to-emerald-500 rounded-full"
                      />
                    </div>
                  </div>
                </div>

                {/* Alternating Pathway Nodes */}
                <div className="relative max-w-3xl mx-auto space-y-6">
                  {/* Center Vertical Glowing Spine (desktop) */}
                  <div className="hidden md:block absolute left-1/2 top-4 bottom-4 -translate-x-1/2 w-1 rounded-full bg-gradient-to-b from-emerald-400 via-blue-500 to-slate-200 dark:to-slate-800" />

                  {modLessons.map((lesson, idx) => {
                    const globalIdx = lessons.findIndex((l) => String(l._id) === String(lesson._id));
                    const isCompleted = completedSet.has(String(lesson._id));
                    const isInProgress = !isCompleted && globalIdx === firstIncompleteIndex;
                    const isRight = idx % 2 === 1;
                    const isHovered = hoveredLessonId === lesson._id;

                    return (
                      <motion.div
                        key={lesson._id}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.08 }}
                        onMouseEnter={() => setHoveredLessonId(lesson._id)}
                        onMouseLeave={() => setHoveredLessonId(null)}
                        className={`relative flex flex-col md:flex-row items-center ${
                          isRight ? 'md:flex-row-reverse' : ''
                        }`}
                      >
                        <div className="w-full md:w-[45%]">
                          <Link to={`/student/courses/${courseId}/lessons/${lesson._id}`}>
                            <motion.div
                              whileHover={{ y: -4, scale: 1.01 }}
                              className={`p-5 rounded-2xl border transition-all shadow-sm ${
                                isCompleted
                                  ? 'bg-white dark:bg-slate-900 border-emerald-300 dark:border-emerald-800 shadow-emerald-500/10'
                                  : isInProgress
                                  ? 'bg-white dark:bg-slate-900 border-blue-500 ring-4 ring-blue-500/15 shadow-lg shadow-blue-600/10'
                                  : 'glass-card border-slate-200 dark:border-slate-800 hover:border-blue-300'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2 mb-2">
                                <span className="text-xs font-extrabold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                                  Day {lesson.dayNumber}
                                </span>
                                <Badge tone={isCompleted ? 'green' : isInProgress ? 'blue' : 'slate'}>
                                  {isCompleted ? 'Completed' : isInProgress ? 'Active Node' : 'Up Next'}
                                </Badge>
                              </div>
                              <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white mb-2">
                                {lesson.title}
                              </h3>
                              <div className="flex flex-wrap gap-1.5 mb-3">
                                {(lesson.topics || []).map((t, i) => (
                                  <span
                                    key={i}
                                    className="px-2 py-0.5 rounded-md bg-blue-50/80 dark:bg-slate-800 text-[11px] text-blue-800 dark:text-blue-300"
                                  >
                                    {t}
                                  </span>
                                ))}
                              </div>
                              <div className="flex items-center justify-between text-xs text-slate-500">
                                <span className="flex items-center gap-1">
                                  <Clock className="w-3.5 h-3.5" /> {lesson.estimatedMinutes} mins
                                </span>
                                <span className={`font-semibold text-blue-700 dark:text-blue-400 transition-transform ${isHovered ? 'translate-x-1' : ''}`}>
                                  {isCompleted ? 'Review →' : 'Start Lesson →'}
                                </span>
                              </div>
                            </motion.div>
                          </Link>
                        </div>

                        {/* Center Node Pin */}
                        <div className="hidden md:flex w-[10%] justify-center z-10">
                          <motion.div
                            animate={isInProgress ? { scale: [1, 1.15, 1] } : {}}
                            transition={{ repeat: Infinity, duration: 2 }}
                            className={`w-10 h-10 rounded-full flex items-center justify-center border-4 shadow-md ${
                              isCompleted
                                ? 'bg-emerald-500 border-emerald-100 text-white'
                                : isInProgress
                                ? 'bg-blue-600 border-blue-100 text-white'
                                : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400'
                            }`}
                          >
                            {isCompleted ? (
                              <CheckCircle2 className="w-5 h-5" />
                            ) : isInProgress ? (
                              <CircleDot className="w-5 h-5" />
                            ) : (
                              <Lock className="w-4 h-4" />
                            )}
                          </motion.div>
                        </div>

                        <div className="hidden md:block w-[45%]" />
                      </motion.div>
                    );
                  })}
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

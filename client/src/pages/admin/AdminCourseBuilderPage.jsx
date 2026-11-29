import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ArrowLeft, BookOpen, Code2, ClipboardCheck, Layers, Settings, Globe, FileEdit } from 'lucide-react';
import { api } from '../../services/api';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Skeleton } from '../../components/ui/Skeleton';
import { CourseOverviewTab } from '../../components/admin/studio/CourseOverviewTab';
import { RoadmapModulesTab } from '../../components/admin/studio/RoadmapModulesTab';
import { DailyNotesTab } from '../../components/admin/studio/DailyNotesTab';
import { ProblemsTab } from '../../components/admin/studio/ProblemsTab';
import { QuizzesAssignmentsTab } from '../../components/admin/studio/QuizzesAssignmentsTab';

const TABS = [
  { id: 'overview', label: 'Overview & Pricing', icon: Settings },
  { id: 'roadmap', label: 'Roadmap & Modules', icon: Layers },
  { id: 'notes', label: 'Daily Notes', icon: BookOpen },
  { id: 'problems', label: 'Practice Problems', icon: Code2 },
  { id: 'quizzes', label: 'Quizzes & Capstone', icon: ClipboardCheck },
];

export default function AdminCourseBuilderPage() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const isNew = !courseId || courseId === 'new';

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(!isNew);
  const [tab, setTab] = useState('overview');

  const loadFull = () => {
    if (isNew) return;
    setLoading(true);
    api
      .get(`/admin/courses/${courseId}/full`)
      .then((res) => setData(res.data.data))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadFull();
  }, [courseId]);

  if (!isNew && (loading || !data)) return <Skeleton className="h-96 w-full" />;

  const course = isNew
    ? {
        title: '',
        description: '',
        price: 9999,
        duration: '8 Weeks',
        level: 'Beginner',
        category: 'Engineering',
        status: 'draft',
      }
    : data.course;

  const { modules = [], lessons = [], problems = [], quizzes = [], assignments = [] } = data || {};

  const togglePublish = async () => {
    if (isNew) return;
    const nextStatus = course.status === 'published' ? 'draft' : 'published';
    await api.put(`/admin/courses/${course._id}`, { status: nextStatus });
    toast.success(`Course ${nextStatus}`);
    loadFull();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link to="/admin/courses" className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-blue-700 mb-1">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Courses
          </Link>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isNew ? 'Create New Course' : course.title}
            </h1>
            <Badge tone={course.status === 'published' ? 'green' : 'amber'}>{course.status}</Badge>
          </div>
        </div>
        {!isNew && (
          <Button size="sm" variant={course.status === 'published' ? 'outline' : 'primary'} onClick={togglePublish}>
            {course.status === 'published' ? <FileEdit className="w-4 h-4" /> : <Globe className="w-4 h-4" />}
            {course.status === 'published' ? 'Unpublish' : 'Publish Course'}
          </Button>
        )}
      </div>

      {/* Studio Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {TABS.map((t) => {
          const disabled = isNew && t.id !== 'overview';
          return (
            <button
              key={t.id}
              disabled={disabled}
              onClick={() => setTab(t.id)}
              title={disabled ? 'Save Course Overview first to unlock content tabs' : ''}
              className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all disabled:opacity-45 disabled:cursor-not-allowed ${
                tab === t.id
                  ? 'bg-blue-700 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              <t.icon className="w-4 h-4" /> {t.label}
            </button>
          );
        })}
      </div>

      {isNew && (
        <p className="text-xs text-blue-700 dark:text-blue-400 font-medium">
          Step 1: Fill out Course Overview & Pricing below and save to unlock Roadmap, Daily Notes, Problems, and Quizzes.
        </p>
      )}

      {tab === 'overview' && (
        <CourseOverviewTab
          course={course}
          isNew={isNew}
          onCreated={(newCourse) => {
            navigate(`/admin/courses/${newCourse._id}/builder`, { replace: true });
            setTab('roadmap');
          }}
          onSaved={loadFull}
        />
      )}
      {!isNew && tab === 'roadmap' && (
        <RoadmapModulesTab courseId={courseId} modules={modules} lessons={lessons} onRefresh={loadFull} />
      )}
      {!isNew && tab === 'notes' && (
        <DailyNotesTab courseId={courseId} modules={modules} lessons={lessons} onRefresh={loadFull} />
      )}
      {!isNew && tab === 'problems' && (
        <ProblemsTab courseId={courseId} problems={problems} onRefresh={loadFull} />
      )}
      {!isNew && tab === 'quizzes' && (
        <QuizzesAssignmentsTab
          courseId={courseId}
          modules={modules}
          quizzes={quizzes}
          assignments={assignments}
          onRefresh={loadFull}
        />
      )}
    </div>
  );
}

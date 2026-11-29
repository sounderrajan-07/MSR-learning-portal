import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Award, BookOpen, ExternalLink, GraduationCap } from 'lucide-react';
import { api } from '../services/api';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';

export default function PublicPortfolioPage() {
  const { studentId } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get(`/public/portfolio/${studentId}`)
      .then((res) => setData(res.data.data))
      .catch(() => setError('Student portfolio not found.'));
  }, [studentId]);

  if (error) {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center p-6">
        <Card className="p-8 text-center space-y-3">
          <p className="text-sm text-rose-600">{error}</p>
          <Link to="/" className="text-xs text-blue-700 hover:underline">← Back to MSR Portal</Link>
        </Card>
      </div>
    );
  }

  if (!data) return <div className="min-h-[100dvh] flex items-center justify-center text-sm text-slate-500">Loading portfolio...</div>;

  const { student, certificates, enrollments } = data;

  return (
    <div className="min-h-[100dvh] bg-slate-50 dark:bg-[#0B1120] py-10 px-4">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-2 font-bold text-sm text-blue-700">
            <GraduationCap className="w-5 h-5" /> MSR Learning Portal
          </Link>
          <Badge tone="blue">Level {student.level} · {student.xp} XP</Badge>
        </div>

        <Card className="p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6">
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-blue-700 to-sky-500 text-white text-3xl font-extrabold flex items-center justify-center overflow-hidden shrink-0">
            {student.avatar ? <img src={student.avatar} alt={student.name} className="w-full h-full object-cover" /> : student.name?.[0]}
          </div>
          <div className="space-y-2 text-center sm:text-left">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{student.name}</h1>
            {student.college && <p className="text-xs text-slate-500">{student.college}</p>}
            {student.bio && <p className="text-sm text-slate-600 dark:text-slate-300">{student.bio}</p>}
            <div className="flex flex-wrap justify-center sm:justify-start gap-1.5 pt-1">
              {(student.skills || []).map((s, i) => <Badge key={i} tone="blue">{s}</Badge>)}
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-6 space-y-3">
            <h2 className="font-bold text-sm flex items-center gap-2"><BookOpen className="w-4 h-4 text-blue-600" /> Enrolled Tracks</h2>
            {enrollments.map((e) => (
              <div key={e._id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs flex justify-between">
                <span className="font-semibold">{e.course?.title}</span>
                <Badge tone="slate">{e.course?.level}</Badge>
              </div>
            ))}
          </Card>

          <Card className="p-6 space-y-3">
            <h2 className="font-bold text-sm flex items-center gap-2"><Award className="w-4 h-4 text-amber-500" /> Verified Certificates</h2>
            {certificates.length === 0 ? (
              <p className="text-xs text-slate-500">No certificates issued yet.</p>
            ) : (
              certificates.map((c) => (
                <Link key={c._id} to={`/verify/${c.verificationId}`} className="p-3 rounded-xl bg-blue-50/70 dark:bg-slate-800 text-xs flex items-center justify-between">
                  <span className="font-semibold">{c.course?.title}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-blue-600" />
                </Link>
              ))
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}

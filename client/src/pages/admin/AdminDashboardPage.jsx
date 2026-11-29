import { useEffect, useState } from 'react';
import { Users, BookOpen, IndianRupee, ClipboardList, TrendingUp, UserCheck } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, AreaChart, Area, CartesianGrid } from 'recharts';
import { api } from '../../services/api';
import { Card } from '../../components/ui/Card';
import { Skeleton } from '../../components/ui/Skeleton';

export default function AdminDashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/admin/overview')
      .then((res) => setData(res.data.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Skeleton className="h-96 w-full" />;

  const k = data?.kpis || {};
  const cards = [
    { label: 'Total Students', value: k.totalStudents, icon: Users },
    { label: 'Active Students', value: k.activeStudents, icon: UserCheck },
    { label: 'Total Revenue', value: `₹${(k.totalRevenue || 0).toLocaleString('en-IN')}`, icon: IndianRupee },
    { label: 'Pending Submissions', value: k.pendingSubmissions, icon: ClipboardList },
    { label: 'Active Enrollments', value: k.activeEnrollments, icon: BookOpen },
    { label: 'Avg Completion', value: `${k.completionRate || 0}%`, icon: TrendingUp },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Admin Overview</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {cards.map((c, idx) => (
          <Card key={idx} className="p-5 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500">{c.label}</p>
              <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{c.value}</p>
            </div>
            <div className="w-11 h-11 rounded-2xl bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-400 flex items-center justify-center">
              <c.icon className="w-5 h-5" />
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="font-semibold text-sm mb-4">Revenue Trend (INR)</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data?.revenueTrend || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Area type="monotone" dataKey="revenue" stroke="#1D4ED8" fill="#DBEAFE" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-semibold text-sm mb-4">Enrollments Per Course</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data?.enrollmentsPerCourse || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="enrollments" fill="#2563EB" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="font-semibold text-sm mb-3">Inactive / At-Risk Students (0-day Streak)</h2>
          {data?.inactiveStudents?.length === 0 ? (
            <p className="text-xs text-slate-500">All students are active!</p>
          ) : (
            <div className="space-y-2 text-xs">
              {(data?.inactiveStudents || []).map((st) => (
                <div key={st._id} className="p-2.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 flex justify-between">
                  <span className="font-semibold">{st.name}</span>
                  <span className="text-slate-500">{st.email}</span>
                </div>
              ))}
            </div>
          )}
        </Card>
        <Card className="p-6">
          <h2 className="font-semibold text-sm mb-3">Practice Problem Spotlight</h2>
          <div className="space-y-2 text-xs">
            {(data?.hardestProblems || []).map((pr) => (
              <div key={pr._id} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 flex justify-between">
                <span className="font-medium">{pr.title}</span>
                <span className="uppercase text-[10px] font-bold text-blue-600">{pr.difficulty}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

export function DashboardCard({ title, value, delta }) {
  return (
    <div className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm">
      <p className="text-sm text-slate-500">{title}</p>
      <p className="text-2xl font-bold mt-1">{value}</p>
      {delta && <span className="text-xs text-emerald-600">{delta}</span>}
    </div>
  );
}

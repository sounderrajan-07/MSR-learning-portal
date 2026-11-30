export function ProgressBar({ pct }) {
  const clamped = Math.min(100, Math.max(0, pct));
  return <div className="w-full bg-slate-200 rounded-full h-2.5"><div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${clamped}%` }} /></div>;
}

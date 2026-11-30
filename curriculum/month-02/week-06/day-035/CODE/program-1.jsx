const TONES = {
  success: 'bg-emerald-100 text-emerald-800',
  warning: 'bg-amber-100 text-amber-800',
};
export function StatusBadge({ tone = 'success', label }) {
  return <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${TONES[tone]}`}>{label}</span>;
}

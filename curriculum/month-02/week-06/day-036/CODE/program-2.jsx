export function EmptyState({ title = 'Nothing here yet', action }) {
  return (
    <div className="text-center py-12 border border-dashed rounded-xl">
      <p className="text-slate-600 font-medium">{title}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

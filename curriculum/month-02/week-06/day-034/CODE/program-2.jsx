export function UnreadBell({ count }) {
  return (
    <div>
      <span>Alerts</span>
      {count > 0 && <span className="badge">{count}</span>}
    </div>
  );
}

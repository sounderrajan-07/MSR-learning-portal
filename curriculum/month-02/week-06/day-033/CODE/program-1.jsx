export function Card({ title, children }) {
  return (
    <div className="rounded-xl border p-5 bg-white">
      <h3 className="font-bold mb-2">{title}</h3>
      <div>{children}</div>
    </div>
  );
}

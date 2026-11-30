export function LessonList({ lessons }) {
  if (lessons.length === 0) return <p>No lessons found.</p>;
  return (
    <ul>
      {lessons.map((l) => (
        <li key={l.id}>{l.dayNumber}: {l.title}</li>
      ))}
    </ul>
  );
}

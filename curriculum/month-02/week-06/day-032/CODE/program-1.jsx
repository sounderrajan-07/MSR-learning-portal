export function CourseHeader({ title, day }) {
  return (
    <>
      <span className="badge">Day {day}</span>
      <h2>{title.toUpperCase()}</h2>
    </>
  );
}

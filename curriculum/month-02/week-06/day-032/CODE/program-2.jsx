export function StatCard() {
  const streak = 7;
  return (
    <div className="card">
      <p>Current Streak: {streak} days</p>
      <small>{streak >= 7 ? 'Warrior!' : 'Keep going!'}</small>
    </div>
  );
}

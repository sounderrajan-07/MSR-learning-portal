interface Student {
  id: string;
  name: string;
  xp: number;
  bio?: string;
}
function formatBadge(s: Student): string {
  return `${s.name} (${s.xp} XP)`;
}

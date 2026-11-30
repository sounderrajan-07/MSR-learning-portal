const students = [
  { name: 'Anu', score: 85 },
  { name: 'Bala', score: 42 },
  { name: 'Divya', score: 91 },
];
const passed = students.filter(s => s.score >= 50).map(s => s.name);
console.log(passed);

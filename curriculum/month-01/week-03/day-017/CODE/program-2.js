const tasks = [
  { title: 'HTML', done: true },
  { title: 'JS Loops', done: false },
];
for (const t of tasks) {
  console.log(`[${t.done ? 'x' : ' '}] ${t.title}`);
}

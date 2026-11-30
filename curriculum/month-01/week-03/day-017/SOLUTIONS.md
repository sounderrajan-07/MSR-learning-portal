# Solutions — Day 17: Arrays, Objects & Basic Debugging in Chrome DevTools

### Program 1: Student Course Object & Dynamic Lookup
```javascript
const student = { name: 'Priya', xp: 250, skills: ['HTML', 'CSS'] };
student.skills.push('JavaScript');
console.log(student.name, 'Skills:', student.skills.join(', '));
console.log('Keys:', Object.keys(student));
```
- **Expected Output:** `Priya Skills: HTML, CSS, JavaScript`
- **Explanation:** Demonstrates array mutation inside an object and Object.keys inspection.

### Program 2: Array of Objects Summary
```javascript
const tasks = [
  { title: 'HTML', done: true },
  { title: 'JS Loops', done: false },
];
for (const t of tasks) {
  console.log(`[${t.done ? 'x' : ' '}] ${t.title}`);
}
```
- **Expected Output:** `[x] HTML
[ ] JS Loops`
- **Explanation:** Models structured todo items as an array of objects.

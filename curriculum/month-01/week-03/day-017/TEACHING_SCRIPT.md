# Teaching Script — Day 17: Arrays, Objects & Basic Debugging in Chrome DevTools

## Opening Hook (5 min)
"Today on Day 17, we master **Arrays, Objects & Basic Debugging in Chrome DevTools** — Model structured real-world data with arrays and objects, mutate safely using push/pop/slice/Object.keys, and inspect call stacks with Chrome DevTools breakpoints."

## Concept Walkthrough
- Arrays store ordered collections (0-indexed); objects store named key-value pairs.
- Use bracket notation obj[key] when the property name is stored in a dynamic variable.
- Object.keys(), Object.values(), and Object.entries() convert objects into iterable arrays.
- Use Chrome DevTools Sources breakpoints and Watch expressions instead of guessing bugs.

## Live Coding Walkthrough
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

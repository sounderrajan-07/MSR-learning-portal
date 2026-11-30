# Trainer Notes — Day 17: Arrays, Objects & Basic Debugging in Chrome DevTools

**Schedule:** Month 1 • Week 3 • Day 17 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Model structured real-world data with arrays and objects, mutate safely using push/pop/slice/Object.keys, and inspect call stacks with Chrome DevTools breakpoints.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Arrays store ordered collections (0-indexed); objects store named key-value pairs.
- Use bracket notation obj[key] when the property name is stored in a dynamic variable.
- Object.keys(), Object.values(), and Object.entries() convert objects into iterable arrays.
- Use Chrome DevTools Sources breakpoints and Watch expressions instead of guessing bugs.

## Live Demo Code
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

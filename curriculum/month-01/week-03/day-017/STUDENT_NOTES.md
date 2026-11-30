# Day 17: Arrays, Objects & Basic Debugging in Chrome DevTools

**Schedule:** Month 1 • Week 3 • Day 17 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Model structured real-world data with arrays and objects, mutate safely using push/pop/slice/Object.keys, and inspect call stacks with Chrome DevTools breakpoints.

## 2. Key Takeaways
- Arrays store ordered collections (0-indexed); objects store named key-value pairs.
- Use bracket notation obj[key] when the property name is stored in a dynamic variable.
- Object.keys(), Object.values(), and Object.entries() convert objects into iterable arrays.
- Use Chrome DevTools Sources breakpoints and Watch expressions instead of guessing bugs.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Arrays & Objects + Chrome DevTools Debugging
- **Arrays (Ordered Lists):** `const skills = ['HTML', 'CSS', 'JS'];` — index `0`-லிருந்து தொடங்கும். `push()`, `pop()`, `includes()`, `slice()` முக்கியம்.
- **Objects (Key-Value Pairs):** `const student = { name: 'Arun', day: 17 };` — dot (`student.name`) அல்லது bracket (`student['name']`) மூலம் அணுகலாம்.
- **Object Utilities:** `Object.keys(obj)`, `Object.values(obj)`, `Object.entries(obj)`.
- **Chrome DevTools Breakpoints:** `debugger;` statement அல்லது Sources tab-இல் line number click செய்து step-by-step variable values-ஐப் பார்க்கலாம்.

# Day 24: Month 1 Capstone Lab: Todo App + Month 1 Exam Prep

**Schedule:** Month 1 • Week 4 • Day 24 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Combine Semantic HTML5, Tailwind/CSS3, DOM Manipulation, Event Delegation, and localStorage persistence to ship P04 (Interactive Todo App) and review Month 1 core concepts.

## 2. Key Takeaways
- Keep a single source of truth (todos array) and re-render UI from state.
- Persist every add, toggle, and delete mutation to localStorage immediately.
- Use Event Delegation on the todo container for toggle and delete actions.
- Escape or render user text with textContent to keep the Todo App XSS-safe.

## 3. Hands-On Practice Programs
### Program 1: Todo State Reducer Functions
```javascript
let todos = [];
const addTodo = (text) => todos.push({ id: Date.now(), text: text.trim(), done: false });
const toggleTodo = (id) => { todos = todos.map(t => t.id === id ? { ...t, done: !t.done } : t); };
addTodo('Complete Month 1');
toggleTodo(todos[0].id);
console.log(todos);
```
- **Expected Output:** `[{ id: ..., text: "Complete Month 1", done: true }]`
- **Explanation:** Clean state functions ready to pair with render() and localStorage.

### Program 2: Filtering Active vs Completed Tasks
```javascript
const items = [{ text: 'HTML', done: true }, { text: 'Todo Lab', done: false }];
const remaining = items.filter(t => !t.done).length;
console.log(`${remaining} task(s) left`);
```
- **Expected Output:** `1 task(s) left`
- **Explanation:** Derives remaining task count directly from state.

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Month 1 Capstone Lab (P04): Persistent Todo App
- **State-Driven UI:** Todos-ஐ ஒரு Array of Objects (`{ id, text, completed }`) ஆக வைத்து, மாற்றங்கள் நடக்கும்போதெல்லாம் `saveState()` + `renderTodos()` அழைக்கவும்.
- **Filter Tabs:** `All`, `Active`, `Completed` filters + live remaining counter.
- **Month 1 Recap:** Semantic HTML5 -> CSS Box Model/Flex/Grid -> JS Logic -> DOM Delegation -> `localStorage`.

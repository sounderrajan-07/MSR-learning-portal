# Trainer Notes — Day 24: Month 1 Capstone Lab: Todo App + Month 1 Exam Prep

**Schedule:** Month 1 • Week 4 • Day 24 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Combine Semantic HTML5, Tailwind/CSS3, DOM Manipulation, Event Delegation, and localStorage persistence to ship P04 (Interactive Todo App) and review Month 1 core concepts.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Keep a single source of truth (todos array) and re-render UI from state.
- Persist every add, toggle, and delete mutation to localStorage immediately.
- Use Event Delegation on the todo container for toggle and delete actions.
- Escape or render user text with textContent to keep the Todo App XSS-safe.

## Live Demo Code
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

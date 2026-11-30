# Day 24 Code Demos — Month 1 Capstone Lab: Todo App + Month 1 Exam Prep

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

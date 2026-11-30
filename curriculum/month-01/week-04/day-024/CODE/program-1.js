let todos = [];
const addTodo = (text) => todos.push({ id: Date.now(), text: text.trim(), done: false });
const toggleTodo = (id) => { todos = todos.map(t => t.id === id ? { ...t, done: !t.done } : t); };
addTodo('Complete Month 1');
toggleTodo(todos[0].id);
console.log(todos);

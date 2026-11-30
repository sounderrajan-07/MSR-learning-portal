# Day 55 Code Demos — How Node.js Works: V8, Event Loop & Server-Side JS

### Program 1: Inspecting Node Process Info
```javascript
console.log('Node Version:', process.version);
console.log('Platform:', process.platform);
console.log('PID:', process.pid);
```
- **Expected Output:** `Prints Node runtime version, OS platform, and process ID.`
- **Explanation:** Uses the global Node.js process object.

### Program 2: Non-Blocking Timer Order
```javascript
console.log('1: Start');
setTimeout(() => console.log('3: Async callback'), 0);
Promise.resolve().then(() => console.log('2: Microtask'));
```
- **Expected Output:** `1: Start -> 2: Microtask -> 3: Async callback`
- **Explanation:** Demonstrates Node Event Loop priority: sync -> microtask -> timer.

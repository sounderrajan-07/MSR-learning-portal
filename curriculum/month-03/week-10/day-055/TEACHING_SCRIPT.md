# Teaching Script — Day 55: How Node.js Works: V8, Event Loop & Server-Side JS

## Opening Hook (5 min)
"Today on Day 55, we master **How Node.js Works: V8, Event Loop & Server-Side JS** — Transition from browser JS to backend Node.js: V8 engine, libuv Event Loop, non-blocking I/O, process object, and running scripts via node CLI."

## Concept Walkthrough
- Node.js runs JavaScript on the server using Chrome V8 and libuv for async non-blocking I/O.
- Browser globals (window, document) do not exist in Node.js; use process and built-in modules instead.
- Avoid CPU-heavy synchronous loops on the main thread so the Event Loop stays responsive.
- Use node --watch server.js (or nodemon) for fast backend development.

## Live Coding Walkthrough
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

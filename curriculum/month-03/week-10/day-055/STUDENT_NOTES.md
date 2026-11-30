# Day 55: How Node.js Works: V8, Event Loop & Server-Side JS

**Schedule:** Month 3 • Week 10 • Day 55 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Transition from browser JS to backend Node.js: V8 engine, libuv Event Loop, non-blocking I/O, process object, and running scripts via node CLI.

## 2. Key Takeaways
- Node.js runs JavaScript on the server using Chrome V8 and libuv for async non-blocking I/O.
- Browser globals (window, document) do not exist in Node.js; use process and built-in modules instead.
- Avoid CPU-heavy synchronous loops on the main thread so the Event Loop stays responsive.
- Use node --watch server.js (or nodemon) for fast backend development.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Node.js என்றால் என்ன?
- **Browser-க்கு வெளியே JS:** Chrome-இன் **V8 Engine** + **libuv** (async I/O) சேர்ந்து உருவாக்கப்பட்ட server-side runtime தான் Node.js.
- **Non-Blocking I/O:** DB query அல்லது file read நடக்கும்போது server thread block ஆகாமல் மற்ற user requests-ஐக் கையாளும்!
- **Browser vs Node:** Node-இல் `window`, `document` கிடையாது; ஆனால் `process`, `fs`, `path`, `os` உள்ளன.

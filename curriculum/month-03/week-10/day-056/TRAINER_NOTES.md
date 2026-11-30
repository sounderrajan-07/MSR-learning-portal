# Trainer Notes — Day 56: Built-in Node Modules (fs, path, os) & CLI Args

**Schedule:** Month 3 • Week 10 • Day 56 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Read and write files asynchronously with fs/promises, construct cross-platform paths with path.join/resolve, read system metrics with os, and parse process.argv.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Use node:fs/promises (async) instead of blocking *Sync methods in request handlers.
- Always use path.join() or path.resolve() rather than hardcoded "/" or "\" slashes.
- In ES modules, derive __dirname via fileURLToPath(import.meta.url).
- Read CLI flags and positional args from process.argv.slice(2).

## Live Demo Code
### Program 1: Cross-Platform Path & OS Info
```javascript
import path from 'node:path';
import os from 'node:os';
console.log('Joined:', path.join('curriculum', 'month-01', 'README.md'));
console.log('CPUs:', os.cpus().length);
```
- **Expected Output:** `Outputs OS-appropriate path and CPU core count.`
- **Explanation:** Uses node: prefix built-in imports.

### Program 2: Parsing CLI Arguments
```javascript
const args = process.argv.slice(2);
console.log('CLI Args:', args);
```
- **Expected Output:** `Logs array of arguments passed after the script filename.`
- **Explanation:** First two elements of process.argv are node executable and script path.

# Day 56: Built-in Node Modules (fs, path, os) & CLI Args

**Schedule:** Month 3 • Week 10 • Day 56 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Read and write files asynchronously with fs/promises, construct cross-platform paths with path.join/resolve, read system metrics with os, and parse process.argv.

## 2. Key Takeaways
- Use node:fs/promises (async) instead of blocking *Sync methods in request handlers.
- Always use path.join() or path.resolve() rather than hardcoded "/" or "\" slashes.
- In ES modules, derive __dirname via fileURLToPath(import.meta.url).
- Read CLI flags and positional args from process.argv.slice(2).

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Built-in Node Modules (`fs`, `path`, `os`)
- **`fs/promises`:** `await fs.readFile()`, `await fs.writeFile()` — server-இல் எப்போதும் async `fs/promises` பயன்படுத்துங்கள்.
- **`path` Module:** Windows (`\`) vs Linux (`/`) சிக்கல் வராமல் இருக்க `path.join(__dirname, 'data.json')` பயன்படுத்துங்கள்.
- **`process.argv`:** Terminal-இல் அனுப்பும் CLI arguments-ஐப் படிக்க `process.argv.slice(2)`.

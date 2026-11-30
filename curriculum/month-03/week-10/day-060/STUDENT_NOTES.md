# Day 60: Mini Project Lab: Node.js File/Task CLI Tool

**Schedule:** Month 3 • Week 10 • Day 60 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Build P09: a persistent Node.js Task Manager CLI supporting add, list, done, and delete commands backed by a local JSON file via fs/promises.

## 2. Key Takeaways
- Combine process.argv, fs/promises, path, and JSON serialization in a real CLI.
- Handle missing tasks.json gracefully by returning an empty array [] on ENOENT.
- Print clear usage instructions when an unknown CLI command is entered.
- Use process.exitCode = 1 on invalid CLI arguments.

## 3. Hands-On Practice Programs
### Program 1: Safe JSON File Load/Save for CLI
```javascript
import fs from 'node:fs/promises';
async function loadTasks(file) {
  try { return JSON.parse(await fs.readFile(file, 'utf8')); }
  catch { return []; }
}
console.log(typeof loadTasks);
```
- **Expected Output:** `function`
- **Explanation:** Creates clean fallback [] when tasks.json does not exist yet.

### Program 2: CLI Command Dispatcher
```javascript
const [cmd, ...rest] = ['add', 'Build', 'CLI'];
if (cmd === 'add') console.log('Adding:', rest.join(' '));
```
- **Expected Output:** `Adding: Build CLI`
- **Explanation:** Destructures subcommand and remaining text arguments cleanly.

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Mini Project Lab (P09): Node.js Task CLI
- **Commands:** `node cli.js add "Learn Express"`, `node cli.js list`, `node cli.js done 1`, `node cli.js delete 1`.
- **Persistence:** `tasks.json` file-ஐ `fs/promises` மூலம் படித்து update செய்து சேமிக்கவும்.

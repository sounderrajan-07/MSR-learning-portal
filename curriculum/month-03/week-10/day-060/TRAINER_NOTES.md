# Trainer Notes — Day 60: Mini Project Lab: Node.js File/Task CLI Tool

**Schedule:** Month 3 • Week 10 • Day 60 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Build P09: a persistent Node.js Task Manager CLI supporting add, list, done, and delete commands backed by a local JSON file via fs/promises.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Combine process.argv, fs/promises, path, and JSON serialization in a real CLI.
- Handle missing tasks.json gracefully by returning an empty array [] on ENOENT.
- Print clear usage instructions when an unknown CLI command is entered.
- Use process.exitCode = 1 on invalid CLI arguments.

## Live Demo Code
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

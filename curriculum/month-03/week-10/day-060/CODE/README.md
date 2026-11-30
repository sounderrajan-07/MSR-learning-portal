# Day 60 Code Demos — Mini Project Lab: Node.js File/Task CLI Tool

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

# Day 56 Code Demos — Built-in Node Modules (fs, path, os) & CLI Args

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

# Day 57 Code Demos — npm, package.json, Scripts & Semantic Versioning

### Program 1: Clean Backend package.json Scripts
```json
{
  "name": "msr-api",
  "type": "module",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js",
    "test": "node --test"
  }
}
```
- **Expected Output:** `Enables ESM imports and npm run dev / npm start workflows.`
- **Explanation:** Minimal production-ready Node package.json.

### Program 2: Reading package.json Version in Node
```javascript
import fs from 'node:fs';
const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
console.log(pkg.name, pkg.version);
```
- **Expected Output:** `Prints project name and semantic version.`
- **Explanation:** Reads local package metadata cleanly.

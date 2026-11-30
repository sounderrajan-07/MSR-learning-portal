# Teaching Script — Day 57: npm, package.json, Scripts & Semantic Versioning

## Opening Hook (5 min)
"Today on Day 57, we master **npm, package.json, Scripts & Semantic Versioning** — Manage dependencies with npm, understand package.json vs package-lock.json, configure npm scripts, and decode SemVer (^major.minor.patch)."

## Concept Walkthrough
- Always commit package.json and package-lock.json; always gitignore node_modules/.
- SemVer is MAJOR.MINOR.PATCH: breaking changes bump MAJOR; new features bump MINOR.
- Use npm ci in CI/CD pipelines for deterministic installs from package-lock.json.
- Separate runtime dependencies from devDependencies (nodemon, eslint, vitest).

## Live Coding Walkthrough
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

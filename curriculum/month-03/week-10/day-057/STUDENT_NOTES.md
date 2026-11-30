# Day 57: npm, package.json, Scripts & Semantic Versioning

**Schedule:** Month 3 • Week 10 • Day 57 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Manage dependencies with npm, understand package.json vs package-lock.json, configure npm scripts, and decode SemVer (^major.minor.patch).

## 2. Key Takeaways
- Always commit package.json and package-lock.json; always gitignore node_modules/.
- SemVer is MAJOR.MINOR.PATCH: breaking changes bump MAJOR; new features bump MINOR.
- Use npm ci in CI/CD pipelines for deterministic installs from package-lock.json.
- Separate runtime dependencies from devDependencies (nodemon, eslint, vitest).

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. `npm`, `package.json` & SemVer
- **`package.json` vs `package-lock.json`:** `package.json` தேவைப்படும் packages & scripts பட்டியல்; `package-lock.json` சரியான exact versions-ஐ lock செய்யும் (இரண்டையும் Git-இல் commit செய்ய வேண்டும்!).
- **`node_modules`:** மிகப் பெரிய folder — கட்டாயம் `.gitignore`-இல் சேர்க்க வேண்டும்.
- **SemVer (`MAJOR.MINOR.PATCH`):** `^4.18.2` என்றால் compatible minor/patch updates அனுமதிக்கும் (`4.x.x`).

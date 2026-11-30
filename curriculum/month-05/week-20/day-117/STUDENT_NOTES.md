# Day 117: GitHub Actions CI/CD: Automated Lint, Test & Build

**Schedule:** Month 5 • Week 20 • Day 117 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Automate code quality gates on every pull request and push using GitHub Actions workflows (.github/workflows/ci.yml) for install, Prisma/TS check, tests, and Vite build.

## 2. Key Takeaways
- Store CI workflows as YAML files in .github/workflows/.
- Use actions/checkout@v4, actions/setup-node@v4 with npm caching, and npm ci.
- Run lint, typecheck, automated tests, and production build on every PR.
- Store deployment tokens safely in GitHub Repository Secrets, never in YAML.

## 3. Hands-On Practice Programs
### Program 1: Minimal Node + React GitHub Actions Workflow
```yaml
name: CI
on: [push, pull_request]
jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: cd client && npm ci && npm run build
      - run: cd server && npm ci && npm test
```
- **Expected Output:** `Runs client build and server tests automatically on every commit.`
- **Explanation:** Clean starter CI pipeline for MERN monorepos.

### Program 2: Accessing GitHub Secrets Safely
```yaml
# env:
#   DATABASE_URL: ${{ secrets.DATABASE_URL }}
```
- **Expected Output:** `Injects encrypted repo secrets into CI runner without exposing them in logs.`
- **Explanation:** Standard secrets pattern in GitHub Actions.

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. GitHub Actions CI/CD
- **CI (Continuous Integration):** `main` branch-க்கு push அல்லது PR வரும்போதெல்லாம் தானாகவே `npm ci`, `tsc --noEmit`, tests, மற்றும் `npm run build` இயங்கி pass ஆனால் மட்டுமே merge அனுமதிக்கும்!
- **File Location:** `.github/workflows/ci.yml`.

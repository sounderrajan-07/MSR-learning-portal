# Trainer Notes — Day 117: GitHub Actions CI/CD: Automated Lint, Test & Build

**Schedule:** Month 5 • Week 20 • Day 117 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Automate code quality gates on every pull request and push using GitHub Actions workflows (.github/workflows/ci.yml) for install, Prisma/TS check, tests, and Vite build.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Store CI workflows as YAML files in .github/workflows/.
- Use actions/checkout@v4, actions/setup-node@v4 with npm caching, and npm ci.
- Run lint, typecheck, automated tests, and production build on every PR.
- Store deployment tokens safely in GitHub Repository Secrets, never in YAML.

## Live Demo Code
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

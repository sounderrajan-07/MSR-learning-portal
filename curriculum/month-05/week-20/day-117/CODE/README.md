# Day 117 Code Demos — GitHub Actions CI/CD: Automated Lint, Test & Build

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

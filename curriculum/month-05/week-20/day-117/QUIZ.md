# Quiz — Day 117: GitHub Actions CI/CD: Automated Lint, Test & Build

**Q1.** Where must GitHub Actions workflow YAML files live?
   A) .github/workflows/
   B) workflows/
   C) server/ci/
   D) .git/hooks/

**Q2.** Why use npm ci instead of npm install in CI?
   A) Strictly installs exact versions from package-lock.json and is faster/deterministic
   B) Skips dependencies
   C) Runs Docker
   D) Installs globally

**Q3.** Where should API keys used in CI be stored?
   A) Hardcoded in ci.yml
   B) GitHub Repository Secrets
   C) README.md
   D) client/src/

**Q4.** Which event triggers CI on every pull request?
   A) on: [pull_request]
   B) on: [issue]
   C) on: [fork]
   D) on: [star]

**Q5.** What is the main goal of Continuous Integration (CI)?
   A) Catch broken builds, lint errors, and failing tests before merging
   B) Replace Git
   C) Design UI
   D) Delete branches

---
## Answer Key
- **Q1:** A (.github/workflows/)
- **Q2:** A (Strictly installs exact versions from package-lock.json and is faster/deterministic)
- **Q3:** B (GitHub Repository Secrets)
- **Q4:** A (on: [pull_request])
- **Q5:** A (Catch broken builds, lint errors, and failing tests before merging)

# Day 123: Monorepo/Repo Setup, Git Branching & Core Server

**Schedule:** Month 6 • Week 21 • Day 123 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Initialize a clean client/ + server/ Git repository with .gitignore, .env.example, feature-branch workflow, and a verified Express /health server connected to cloud DB.

## 2. Key Takeaways
- Keep main clean and deployable; develop features in short-lived feat/* branches.
- Commit .gitignore and .env.example in the very first setup commit.
- Boot the Express server with /api/v1/health and DB connectivity verified first.
- Separate client/ and server/ dependencies cleanly.

## 3. Hands-On Practice Programs
### Program 1: Feature Branch Git Flow
```bash
git checkout -b feat/core-server
# implement server + health check
git add .
git commit -m "feat: initialize core express server and db connection"
```
- **Expected Output:** `Clean isolated feature commit ready to merge into main.`
- **Explanation:** Standard Git branching discipline for teams and capstones.

### Program 2: Essential Root .gitignore
```text
node_modules/
.env
client/dist/
*.log
```
- **Expected Output:** `Keeps build artifacts, dependencies, and secrets out of Git history.`
- **Explanation:** First file to configure in every repository.

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Repo Setup & Git Branching
- **Git Workflow:** `main` எப்போதும் clean & deployable ஆக இருக்க வேண்டும். புதிய features-க்கு `feat/auth`, `feat/tasks` branches உருவாக்கி PR/merge செய்யுங்கள்.
- **Core Server:** `/api/v1/health` + DB connection + `helmet` + `cors` + `errorHandler` Day 1-லேயே ready!

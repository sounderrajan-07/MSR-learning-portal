# Trainer Notes — Day 123: Monorepo/Repo Setup, Git Branching & Core Server

**Schedule:** Month 6 • Week 21 • Day 123 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Initialize a clean client/ + server/ Git repository with .gitignore, .env.example, feature-branch workflow, and a verified Express /health server connected to cloud DB.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Keep main clean and deployable; develop features in short-lived feat/* branches.
- Commit .gitignore and .env.example in the very first setup commit.
- Boot the Express server with /api/v1/health and DB connectivity verified first.
- Separate client/ and server/ dependencies cleanly.

## Live Demo Code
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

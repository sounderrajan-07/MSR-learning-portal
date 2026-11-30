# Teaching Script — Day 123: Monorepo/Repo Setup, Git Branching & Core Server

## Opening Hook (5 min)
"Today on Day 123, we master **Monorepo/Repo Setup, Git Branching & Core Server** — Initialize a clean client/ + server/ Git repository with .gitignore, .env.example, feature-branch workflow, and a verified Express /health server connected to cloud DB."

## Concept Walkthrough
- Keep main clean and deployable; develop features in short-lived feat/* branches.
- Commit .gitignore and .env.example in the very first setup commit.
- Boot the Express server with /api/v1/health and DB connectivity verified first.
- Separate client/ and server/ dependencies cleanly.

## Live Coding Walkthrough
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

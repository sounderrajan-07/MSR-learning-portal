# Solutions — Day 123: Monorepo/Repo Setup, Git Branching & Core Server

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

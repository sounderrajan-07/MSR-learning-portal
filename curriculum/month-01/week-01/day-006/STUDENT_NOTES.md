# STUDENT NOTES — Day 6: Git & GitHub Fundamentals for Beginners

- **Month / Week / Day:** Month 1 | Week 1 | Day 6
- **Topic:** Terminal Basics, Git Workflow (`init`, `add`, `commit`, `status`, `log`), `.gitignore`, `README.md` & GitHub `push`
- **Difficulty:** Beginner
- **Prerequisites:** Days 1–5

---

## 1. What You Will Learn Today
- Use basic terminal commands (`pwd`, `ls`, `cd`) inside VS Code.
- Understand **Git** (local history) vs. **GitHub** (cloud backup & portfolio).
- Save code checkpoints using `git init`, `git add`, and `git commit`.
- Ignore unwanted files with `.gitignore` and push your Week 1 Portfolio to GitHub.

---

## 2. Essential Commands Cheat Sheet
| Command | What It Does |
|---|---|
| `pwd` | Shows current folder path |
| `ls` | Lists files in current folder |
| `cd folder` / `cd ..` | Enter a folder / go up one folder |
| `git status` | Shows modified, staged, or untracked files |
| `git init` | Starts Git tracking in the current folder |
| `git add .` | Stages all changes for the next commit |
| `git commit -m "msg"` | Saves a permanent snapshot with a message |
| `git log --oneline` | Lists commit history |
| `git push -u origin main` | Uploads commits to GitHub |

---

## 3. Common Mistakes
1. Running `git init` on your Desktop instead of inside your project folder (always check `pwd`!).
2. Running `git commit` before `git add .`.
3. Writing vague commit messages (`"asdf"`, `"changes"`).
4. Forgetting `.gitignore` (later in Node/React, `node_modules/` can be 300MB+!).

---

## 4. Official Resources
- [Git Handbook (GitHub)](https://guides.github.com/introduction/git-handbook/)
- [Pro Git Book (Free Official Docs)](https://git-scm.com/book/en/v2)

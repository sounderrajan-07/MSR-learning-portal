# TEACHING SCRIPT — Day 6: Git & GitHub Fundamentals for Beginners

## 1. Opening & Revision (00–15 min)
- Reassure students about the terminal (`Ctrl + ~` in VS Code). Teach `pwd`, `ls`, `cd` first.

## 2. Concept Delivery (15–55 min)
- Contrast **Git** (on your laptop) vs **GitHub** (in the cloud).
- Draw the **Moving Box Analogy**: Working Directory → `git add` (pack box) → `git commit` (seal & label box) → `git push` (ship to GitHub).

## 3. Live Coding (55–105 min)
- Run `git config --global` setup.
- `cd` into `demo-portfolio-starter/`, run `git init`, `git status`, `git add .`, `git commit -m "feat: initial semantic HTML5 portfolio"`.
- Edit `README.md`, run `git status`, stage & make a 2nd commit, then `git log --oneline`.
- Show how to create a GitHub repo and run `git remote add origin ...` + `git push -u origin main`.

## 4. Practice & Weekly Handoff (105–165 min)
- Guide `EXERCISES.md`, run `QUIZ.md`, and introduce `WEEKLY_PROJECT.md` (pushing their complete Week 1 Semantic HTML5 Portfolio to GitHub).

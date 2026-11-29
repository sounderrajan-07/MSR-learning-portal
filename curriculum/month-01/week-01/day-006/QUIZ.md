# DAILY QUIZ — Day 6: Git & GitHub Fundamentals for Beginners

## Part A: Questions
1. **[MCQ]** Which command shows which files are modified, staged, or untracked?
   - A) `git log`  B) `git status`  C) `git push`  D) `git init`
2. **[True / False]** Git and GitHub are the exact same thing.
3. **[Identify the Error]** A student edits `index.html` and immediately runs `git commit -m "update"`, but Git says *"nothing added to commit"*. Why?
4. **[MCQ]** Why do we add `.env` and `node_modules/` to `.gitignore`?
   - A) To delete them from our computer  B) To prevent secrets and huge generated folders from being tracked or pushed to GitHub  C) To make HTML load faster  D) Git requires it to run `git init`
5. **[Short Answer]** What is the difference between `git commit` and `git push`?

## Part B: Answer Key
1. **B (`git status`)**
2. **False** — Git is the local version-control software; GitHub is a cloud website that hosts Git repositories.
3. They skipped **`git add .`** (moving changes into the Staging Area before committing).
4. **B** — `.env` holds private API keys/passwords and `node_modules/` is huge and reproducible via `npm install`.
5. `git commit` saves a checkpoint **locally** on your computer; `git push` uploads those local commits to a **remote** repository like GitHub.

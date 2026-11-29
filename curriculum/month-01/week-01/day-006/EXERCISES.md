# HANDS-ON EXERCISES — Day 6: Git & GitHub Fundamentals for Beginners

## Problem 1 — Easy: First Local Git Repository
- Create a folder `git-practice/`, `cd` into it, verify with `pwd`, run `git init`, create `index.html`, stage it with `git add .`, and commit with `"feat: add initial html page"`. Verify using `git log --oneline`.

## Problem 2 — Medium: Multi-Commit History & `.gitignore`
- Inside `git-practice/`, add a `.gitignore` ignoring `.DS_Store`, `Thumbs.db`, and `.env`.
- Create a dummy `.env` file and a `README.md`.
- Run `git status` to verify `.env` is **ignored**, then stage and commit `.gitignore` and `README.md` as a second commit.

## Problem 3 — Challenge: Push Week 1 Portfolio to GitHub
- Create a public GitHub repository named `mern-week1-portfolio`.
- Initialize Git inside your Semantic HTML5 Portfolio folder (built across Days 1–5), add `.gitignore` and `README.md`, make clean commits, connect `origin`, and run `git push -u origin main`.

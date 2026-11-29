# SOLUTIONS — Day 6: Git & GitHub Fundamentals for Beginners

## Solution 1 — Easy
```bash
mkdir git-practice
cd git-practice
pwd
git init
# Create index.html in VS Code, then:
git status
git add .
git commit -m "feat: add initial html page"
git log --oneline
```

## Solution 2 — Medium
```text
# .gitignore
.DS_Store
Thumbs.db
.env
```
```bash
git status
# .env will NOT appear under Untracked files!
git add .gitignore README.md
git commit -m "chore: add gitignore and README"
git log --oneline
```

## Solution 3 — Challenge
```bash
cd path/to/your-week1-portfolio
git init
git add .
git commit -m "feat: complete semantic HTML5 portfolio"
git remote add origin https://github.com/YOUR_USERNAME/mern-week1-portfolio.git
git branch -M main
git push -u origin main
```

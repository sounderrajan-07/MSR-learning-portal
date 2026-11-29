# SLIDES — Day 6: Git & GitHub Fundamentals for Beginners
**Deck Metadata:** 20 Slides | Duration: 2.5–3 Hours | Theme: Clean Light/Indigo Educational

---
## Slide 1: Title Slide
- **Title:** Git & GitHub Fundamentals for Beginners
- **Subtitle:** Month 1 • Week 1 • Day 6 | Full Stack MERN Training

---
## Slide 2: Today's Learning Objectives
- Navigate project folders in Terminal (`pwd`, `ls`, `cd`)
- Explain **Git** (local version control) vs. **GitHub** (cloud hosting)
- Configure Git author identity and initialize a repo (`git init`)
- Execute the 3-stage workflow (`git status`, `git add .`, `git commit`, `git log`)
- Protect secrets with `.gitignore`, write `README.md`, and `git push` to GitHub

---
## Slide 3: Today's Agenda (165 Min)
| Block | Time | Focus |
|---|---|---|
| 1 | `00–15m` | Day 5 Recap & Terminal Basics (`pwd`, `ls`, `cd`) |
| 2 | `15–55m` | Git vs. GitHub & 3-Stage Moving Box Analogy |
| 3 | `55–105m` | Live Demos (`init`, `add`, `commit`, `.gitignore`, `push`) |
| 4 | `105–150m` | Hands-On Practice (`EXERCISES.md`) |
| 5 | `150–165m` | Recap, 5-Q Quiz & Week 1 Portfolio Push |

---
## Slide 4: Day 5 Revision
- `<figure>`/`<figcaption>`, SEO `<meta name="description">`, Open Graph `og:`, Lighthouse >= 90
- Today we save and publish your complete Week 1 Portfolio!

---
## Slide 5: Introduction — The "Final-v2-REAL" Problem
- `portfolio/`, `portfolio-final/`, `portfolio-final-v2/` — messy & fragile!
- What if you accidentally delete half your code or your laptop crashes?

---
## Slide 6: Why This Topic Matters
- Every software team on Earth uses Git & GitHub
- Your GitHub profile is your **live proof of work** for recruiters and clients

---
## Slide 7: Terminal Basics (`Ctrl + ~` in VS Code)
- **`pwd`** (*Print Working Directory*): *"Where am I right now?"*
- **`ls`**: *"What files are in this folder?"*
- **`cd folder`** / **`cd ..`**: *"Enter folder / go up one folder"* (100% safe read-only navigation!)

---
## Slide 8: Git vs. GitHub (Save-Game vs. Cloud)
- **Git:** Installed locally on your laptop — like a **Video Game Save Checkpoint** system
- **GitHub:** Cloud website (`github.com`) that stores your Git history online for backup, sharing, and teamwork

---
## Slide 9: Real-World Analogy — Packing a Moving Box
1. **Working Directory:** Items on the table (editing files)
2. **`git add .` (Staging Area):** Placing chosen items into the box
3. **`git commit -m "..."` (Local Repo):** Sealing the box & writing a clear label
4. **`git push` (GitHub):** Shipping the sealed box to the cloud warehouse

---
## Slide 10: One-Time Git Configuration
```bash
git config --global user.name "Aarav Patel"
git config --global user.email "aarav@example.com"
git config --global init.defaultBranch main
```
- Tells Git who authored each commit snapshot

---
## Slide 11: Core Commands — `init`, `status`, `add`, `commit`, `log`
```bash
pwd                 # Verify you are inside your project folder!
git init            # Start Git tracking here
git status          # Check modified / untracked / staged files
git add .           # Stage all changes
git commit -m "feat: add semantic HTML5 portfolio"
git log --oneline   # View clean commit history
```

---
## Slide 12: `.gitignore` & `README.md`
```text
# .gitignore
.DS_Store
Thumbs.db
.env
node_modules/
```
- **`.gitignore`:** Keeps passwords (`.env`) and huge folders (`node_modules/`) out of Git
- **`README.md`:** Your repository's front-page documentation

---
## Slide 13: Pushing to GitHub (`remote` & `push`)
```bash
git remote add origin https://github.com/USERNAME/mern-week1-portfolio.git
git push -u origin main
```
- Create an empty public repo on GitHub first, then connect `origin` and push!

---
## Slide 14: Live Demo — Starter Portfolio Repo
- `CODE/demo-portfolio-starter/`
- Walking through `git init` → 2 commits → `.gitignore` verification → `git log --oneline`

---
## Slide 15: Common Mistakes
| ❌ Avoid | ✅ Do Instead |
|---|---|
| Running `git init` on Desktop / `C:\Users` | Always check `pwd` first! |
| Running `git commit` without `git add .` | Stage files with `git add .` first |
| Vague messages (`"update"`, `"asdf"`) | Descriptive (`"feat: add contact form"`) |
| Committing `.env` secrets | Add `.env` to `.gitignore` |

---
## Slide 16: Best Practices
- Run `git status` before and after every command
- Commit small, logical milestones (not 1 giant commit at the end)
- Write a clear `README.md` with setup/run instructions

---
## Slide 17: Hands-On Practice (30 Min)
- Open `EXERCISES.md` in `day-006/`
- **Easy:** Initialize `git-practice/` & commit `index.html`
- **Medium:** Add `.gitignore` (verify `.env` is ignored in `git status`) + `README.md`

---
## Slide 18: Challenge Problem (15 Min)
- **Problem 3:** Push your complete Week 1 Semantic HTML5 Portfolio (`mern-week1-portfolio`) to GitHub!

---
## Slide 19: Daily Quiz & Summary
- Complete 5 questions in `QUIZ.md`
- **Top Takeaways:** `pwd` before `git init`, `git status`, `git add .` → `git commit` → `git push`, `.gitignore`

---
## Slide 20: Homework & Sunday Assessment Preview
- **Homework (`HOMEWORK.md`):** Publish your Week 1 Portfolio with 3+ commits, `.gitignore` & `README.md`
- **Sunday:** Week 1 Revision + **15-Question Weekly Assessment** + **Week 1 Coding Test**!

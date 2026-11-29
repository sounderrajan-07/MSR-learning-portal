# USER FLOWS

## Flow 1: Recruiter Reviewing Portfolio
1. Recruiter opens live GitHub Pages URL (`GET /index.html` → `200 OK`).
2. Reads Hero Bio, Skills `<ul>`, and 6-Month Roadmap `<table>`.
3. Clicks **Projects** in `<nav>` (`GET /pages/projects.html` → `200 OK`).
4. Reviews `<article>` project cards and clicks an external GitHub link (opens safely in a new tab).

## Flow 2: Client Submitting a Contact Inquiry
1. Client clicks **Contact** in `<nav>` (`GET /pages/contact.html` → `200 OK`).
2. Clicks `<label>` or `<input>` fields; browser provides native keyboard/email support.
3. Attempts to submit with invalid email or short message → **Browser blocks submission** and displays native validation hint.
4. Enters valid details and clicks **Send Inquiry** (`POST /contact` form payload prepared with `name` keys).

## Flow 3: Developer Updating & Deploying
1. Student edits `pages/projects.html` in VS Code → verifies via Live Server + DevTools.
2. Runs `git status` → `git add .` → `git commit -m "feat: add new project"` → `git push origin main`.
3. GitHub Pages automatically updates the live website.

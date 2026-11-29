# MSR Learning Portal (LMS)

A production-ready Learning Management System for technical courses built with **React (Vite)**, **Tailwind CSS**, **Framer Motion**, **Monaco Editor**, **Node.js**, **Express.js**, and **MongoDB (Mongoose)**.

## Features
- **8 Seeded Technical Courses:** Full Stack MERN, Python, C & C++, AI Tools & Prompt Engineering, AI/ML, Generative AI, Agentic AI & Automation, and Data Analytics.
- **Security & Access Control:** JWT (Access + Refresh), bcrypt (12 rounds), account lockout after 5 failed attempts, optional single active session, Helmet, CORS, rate limiting, Zod validation, NoSQL sanitization, and backend `requireEnrollment` middleware.
- **Student Portal:** Interactive Dashboard, Visual Course Roadmap, Daily Markdown Lessons (TOC, bookmarks, personal notes, PDF print, Doubt Q&A), Practice Problems & Quizzes, Monaco Coding Playground (JS/Python/C/C++/Web Live Preview), Assignments & Final Project Milestones, Streaks (`Asia/Kolkata` cron + freezes + heatmap), XP/Badges, PDF Certificates, Pomodoro Timer, and AI Study Assistant.
- **Admin Panel (`/admin`):** KPI Dashboard, Student Management (CRUD, CSV bulk import/export, enroll with expiry), Course Builder, Submissions Grading Queue, Revenue & Coupons (Razorpay/Mock/Manual Cash/UPI + PDF Invoices + CSV Reports), Announcements, Batches, Doubt Inbox, Audit Logs & JSON Backup.

## Local Setup

1. **Configure Environment:**
   ```bash
   cp .env.example .env
   ```
   By default, `USE_IN_MEMORY_DB=true` is enabled for zero-config local development. For persistent MongoDB or MongoDB Atlas, set `MONGO_URI` and `USE_IN_MEMORY_DB=false`.

2. **Install Dependencies:**
   ```bash
   cd server && npm install
   cd ../client && npm install
   ```

3. **Run Backend & Frontend:**
   ```bash
   # Terminal 1 (Backend on :5000)
   cd server && npm run dev

   # Terminal 2 (Frontend on :5173)
   cd client && npm run dev
   ```

4. **Seed Database (for external MongoDB):**
   ```bash
   cd server && npm run seed
   ```

## Demo Accounts
- **Admin:** `admin@demo.com` / `Admin@123`
- **Student:** `student@demo.com` / `Student@123`

## Running Verification Tests
```bash
cd server
node tests/phase1.test.js
node tests/phase2.test.js
node tests/phase3.test.js
node tests/phase4.test.js
node tests/phase5.test.js
node tests/phase6.test.js
node tests/phase7.test.js
node tests/phase8.test.js
node tests/phase9.test.js
```

### Where to replace Lottie files
Place `.json` Lottie files inside `client/src/assets/lottie/`. Each filename maps automatically via `<LottieAnimation name="..." />` (with built-in animated SVG fallbacks when a file is not yet present):
- `hero-learning.json` → Landing Page Hero
- `login-welcome.json` → Login Page
- `signup-register.json` → Sign Up Page
- `rocket.json` → Student Dashboard Welcome Banner
- `streak-fire.json` → Streak Card
- `trophy.json` → Badge Unlock Modal & Achievements
- `coding.json` → Coding Playground Empty State
- `upload.json` → Submissions Drag-and-Drop Zone
- `success-check.json` → Sign Up / Submission / Lesson Completion
- `notification-bell.json` → Unread Notifications Bell
- `empty-state.json` → Empty Lists & Tables
- `loading.json` → Global Route Page Loader
- `404.json` → Not Found Page

## Production Deployment Guide (Vercel + Render + MongoDB Atlas)

1. **Database (MongoDB Atlas):**
   - Create a free M0 cluster on MongoDB Atlas, allow network access, and copy the `mongodb+srv://...` connection string.
   - Run `MONGO_URI=<your_uri> USE_IN_MEMORY_DB=false node server/seeders/seed.js` once to seed the 8 courses and demo accounts.

2. **Backend (Render):**
   - Create a new **Web Service** pointing to `/server`.
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Set environment variables from `.env.example` (`NODE_ENV=production`, `USE_IN_MEMORY_DB=false`, `MONGO_URI`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `CLIENT_URL=https://your-app.vercel.app`, `JUDGE0_API_KEY`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `AI_API_KEY`).

3. **Frontend (Vercel):**
   - Import the repo in Vercel with Root Directory set to `client`.
   - Framework Preset: `Vite`, Build Command: `npm run build`, Output Directory: `dist`.
   - Configure Vercel rewrite (`vercel.json`) or `VITE_API_URL` to proxy `/api/*` to your Render backend URL.

# TEACHING SCRIPT — Day 1: How the Web Works, VS Code & DevTools Setup

## 1. Session Opening (00–15 min)
- **Greeting & Hook:**
  > "Welcome to Day 1 of Full Stack MERN Development! Today, you don't need any prior coding experience. Every time you open Instagram, Amazon, or YouTube, dozens of hidden steps happen in less than a second. Today we're going to pull back the curtain, see how the web actually works, set up the exact tools professional developers use, and build your first webpage."
- **Quick Classroom Poll:**
  - *"Who here has never written a single line of code before?"* (Reassure everyone that this course starts from zero.)
  - *"What is the difference between Google Chrome and Google.com?"* (Clarify Browser vs. Search Engine.)

---

## 2. Concept Delivery Sequence (15–55 min)
1. **Board Diagram 1 — The Restaurant Analogy:**
   - Draw `Customer (User)` → `Waiter (Browser/HTTP)` → `Kitchen (Server)`.
   - Say: *"Your browser does not store YouTube or Amazon inside your laptop. It sends a polite request over the internet, and a server computer sends the files back."*
2. **Board Diagram 2 — DNS & IP Address:**
   - Say: *"Computers only understand numbers like `142.250.190.46`. Ask: 'Can anyone memorize 20 phone numbers without Contacts?' That's why DNS exists—it's the internet's Contacts app."*
3. **URL & HTTP/HTTPS:**
   - Write `https://www.msrportal.com/courses/mern` on the board and label **Protocol**, **Domain**, and **Path**.
   - Highlight the **`s`** in `https://`: *"Never type a password on a site without HTTPS."*
   - Introduce `200 OK`, `404 Not Found`, and `500 Internal Server Error`.

---

## 3. Live Coding & Tool Setup (55–105 min)
- **Step 1 — Check File Extensions & Create Folder:**
  - Show how to enable file name extensions on screen. Create `day-001` folder and open it in VS Code.
- **Step 2 — Install Extensions:**
  - Guide class to install **Live Server** and **Prettier**, and turn on **File → Auto Save**.
- **Step 3 — Demo 1 (First HTML5 Page):**
  - Create `index.html`. Type `!` + `Tab` slowly so students see Emmet magic.
  - Explain `<!DOCTYPE html>`, `<head>`, `<title>`, `<body>`, `<h1>`, `<p>`.
  - Click **Go Live** and point out `http://127.0.0.1:5500/index.html`.
- **Step 4 — Demo 2 (DevTools & Deliberate 404 Bug):**
  - Press `F12` → **Network** tab → Refresh → Show `200 OK`.
  - Change the URL in the browser bar to `/hello.html` → Show **`404 Not Found`** in red!
  - Switch to **Elements** tab → Edit `<h1>` live → Refresh to prove server files didn't change.
- **Step 5 — Demo 3 (Bio Card):**
  - Build the structured Bio Card with `<h1>`, `<h2>`, and `<p>` tags.

---

## 4. Hands-On Facilitation (105–150 min)
- Direct students to `EXERCISES.md`:
  - *"Start with Problem 1 (Easy) and Problem 2 (Medium). If you finish early, try Problem 3 (Challenge)."*
- **Roaming Checklist:**
  - Check that students aren't opening `file:///...` instead of Live Server.
  - Check that no one saved `index.html.txt`.
  - Check that everyone has DevTools `Network` tab working.

---

## 5. Closing, Quiz & Homework (150–165 min)
- Ask 3 students to summarize 1 thing they learned today.
- Run the 5-question `QUIZ.md` verbally or on paper/LMS.
- Walk through `HOMEWORK.md` requirements and remind them of tomorrow's topic (Day 2: HTML5 Text, Links, Images & File Paths).

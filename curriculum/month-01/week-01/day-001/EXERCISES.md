# HANDS-ON EXERCISES — Day 1: How the Web Works, VS Code & DevTools Setup

> **Rule:** Attempt every problem yourself before checking `SOLUTIONS.md`. Always open your `.html` files using **VS Code Live Server** (`http://127.0.0.1:5500/...`), not by double-clicking.

---

## Problem 1 — Easy: Your First Valid HTML5 Page
- **Skills Tested:** VS Code file creation, HTML5 boilerplate (`!`), `<title>`, `<h1>`, `<p>`, Live Server.
- **Problem Statement:**
  Create a new file named `welcome.html` inside a folder `exercise-1/`. Build a valid HTML5 webpage that introduces yourself and states why you joined the MERN Stack course.
- **Requirements:**
  1. Include `<!DOCTYPE html>`, `<html lang="en">`, `<head>`, and `<body>`.
  2. Set the browser tab `<title>` to `My Coding Journey - Day 1`.
  3. Add one `<h1>` heading with your full name.
  4. Add two `<p>` paragraphs: one about your background and one about your goal for Month 1.
- **Expected Behaviour:**
  Opening `welcome.html` via Live Server displays your name as a large heading, two readable paragraphs below it, and `My Coding Journey - Day 1` on the browser tab.
- **Hints:**
  - Type `!` and press `Tab` in VS Code to generate the HTML5 skeleton quickly.
  - Double-check that your heading and paragraphs are inside `<body>`, not `<head>`.

---

## Problem 2 — Medium: Multi-Section Course Roadmap & DevTools Edit
- **Skills Tested:** HTML5 heading hierarchy (`<h1>`, `<h2>`), multiple paragraphs, Chrome DevTools (`Elements` & `Network` tabs).
- **Problem Statement:**
  Create `roadmap.html` inside `exercise-2/` that outlines the 4 core technologies of the MERN stack (**MongoDB**, **Express.js**, **React**, **Node.js**). Then inspect it with Chrome DevTools.
- **Requirements:**
  1. Browser tab `<title>`: `MERN Stack Overview`.
  2. One `<h1>`: `The MERN Stack Roadmap`.
  3. Four `<h2>` subheadings—one for each technology (`MongoDB`, `Express.js`, `React`, `Node.js`)—each followed by a `<p>` explaining in 1–2 sentences whether it runs on the **Client** or **Server** (or Database).
  4. Open the page with Live Server, press `F12`, check the **Network** tab for `200 OK`, and use the **Elements** tab to temporarily change the `<h1>` text in the browser. Refresh to verify it resets.
- **Expected Behaviour:**
  Cleanly structured 4-section webpage; Network tab confirms `GET` request returned `200 OK`.
- **Hints:**
  - Press `Ctrl+R` while the **Network** tab is open if the request list looks empty.

---

## Problem 3 — Challenge: Product Launch Page & HTTP Status Investigation
- **Skills Tested:** Independent page structuring, URL anatomy, HTTP status debugging (`200` vs `404`), DevTools inspection.
- **Problem Statement:**
  You are building a teaser page for a new startup called **QuickCart** (`launch.html` inside `exercise-3/`). After building it, you must investigate how a server responds to valid vs. invalid URLs.
- **Requirements:**
  1. Create `launch.html` with `<title>QuickCart | Coming Soon</title>`.
  2. Include `<h1>` (`QuickCart — Groceries in 10 Minutes`), an `<h2>` (`Why QuickCart?`), two descriptive `<p>` tags, and an `<h2>` (`How Our Website Works`) with a `<p>` explaining what happens when a customer visits `https://quickcart.in/offers` (mention **DNS**, **Client**, **Server**, and **HTTPS**).
  3. Open `launch.html` in Live Server with DevTools **Network** tab open and note the status code (`200`).
  4. In the browser address bar, manually change `/launch.html` to `/missing-page.html` and press Enter. Observe the status code (`404`) in the Network tab and explain *why* it happened in a short comment (`<!-- ... -->`) at the bottom of `launch.html`.
- **Expected Behaviour:**
  `launch.html` renders cleanly, shows `200 OK` on valid load, and you can demonstrate a `404 Not Found` in the Network tab.
- **Hints:**
  - HTML comments look like `<!-- Your explanation here -->` and are hidden on the webpage, though visible in DevTools Elements!

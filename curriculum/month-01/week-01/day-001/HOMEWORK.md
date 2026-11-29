# HOMEWORK — Day 1: How the Web Works, VS Code & DevTools Setup

- **Estimated Time:** 1 – 1.5 Hours
- **Task Title:** "My Dream Tech Company" Webpage & DevTools Inspection Log

---

## 1. Real-World Scenario
You have been hired as a junior web assistant to draft the very first informational webpage for a fictional or real tech company you admire (e.g., an EdTech platform, EV startup, or Cloud SaaS company). Before adding colors or layouts in Week 2, you must deliver a clean, valid HTML5 document and verify its HTTP behavior using Chrome DevTools.

---

## 2. Requirements
1. Create a folder named `day-001-homework/` with a file named `index.html`.
2. Use a valid HTML5 boilerplate (`<!DOCTYPE html>`, `lang="en"`, UTF-8 meta, viewport meta).
3. Set `<title>` to `<Company Name> | Official Overview`.
4. Include:
   - One `<h1>` with the company name.
   - At least three `<h2>` sections (e.g., *Our Mission*, *Products & Services*, *How Customers Reach Us Online*).
   - At least one `<p>` under each `<h2>`.
   - In the *How Customers Reach Us Online* section, accurately explain in your own words how **DNS**, **Client**, **Server**, and **HTTPS** work when a user visits the company's website.
5. Create a short `OBSERVATIONS.txt` file inside `day-001-homework/` recording:
   - The exact Live Server URL you used.
   - The HTTP Status Code and Request Method shown in Chrome DevTools **Network** tab for `index.html`.
   - What happened when you visited a non-existent URL like `/test-404.html`.

---

## 3. Restrictions & Rules
- Use **only** HTML5 tags covered today (`<!DOCTYPE html>`, `<html>`, `<head>`, `<meta>`, `<title>`, `<body>`, `<h1>`, `<h2>`, `<p>`, and HTML comments). Do not copy-paste CSS or JavaScript from the internet yet.
- File and folder names must be **all lowercase** with hyphens (no spaces).

---

## 4. Expected Output
- Opening `day-001-homework/` via Live Server automatically loads `index.html` with clean heading hierarchy and readable paragraphs.
- `OBSERVATIONS.txt` accurately logs `GET` and `200` for `index.html` and `404` for the missing URL.

---

## 5. Submission Requirements
- Submit the `day-001-homework/` folder containing:
  - `index.html`
  - `OBSERVATIONS.txt`

---

## 6. Evaluation Criteria (100 Points)
| Criteria | Weight |
|---|---|
| Valid HTML5 Structure & Required Tags (`<!DOCTYPE>`, `<head>`, `<body>`, `<h1>`, `<h2>`, `<p>`) | 40% |
| Accurate Explanation of Client, Server, DNS & HTTPS in Your Own Words | 25% |
| DevTools Network Observations (`200` vs `404`, `GET` method) | 20% |
| Clean Naming Conventions (lowercase, no spaces) & Prettier Formatting | 15% |

---

## 7. Bonus Challenge (Optional)
- Inspect a real public website (e.g., `https://developer.mozilla.org`) using Chrome DevTools **Network** tab, find one `200` request, and write down its **Request URL** and **Remote Address (IP)** in `OBSERVATIONS.txt`.

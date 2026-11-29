# SLIDES — Day 1: How the Web Works, VS Code & DevTools Setup
**Deck Metadata:** 20 Slides | Duration: 2.5–3 Hours | Theme: Clean Light/Indigo Educational (`#1E3A8A` Primary, `#0F172A` Text, `#F8FAFC` Background)

---

## Slide 1: Title Slide
- **Title:** How the Web Works & Setting Up Your Coding Lab
- **Subtitle:** Month 1 • Week 1 • Day 1 | Full Stack MERN Training
- **Visual Layout:** Clean hero card with Browser ↔ Server diagram badge and VS Code icon.
- **Speaker Notes Summary:** Welcome students warmly; emphasize zero prior coding experience is required. *(Full guidance in `SPEAKER_NOTES.md`)*

---

## Slide 2: Today's Learning Objectives
- Explain **Client vs. Server**
- Trace **DNS → IP → HTTP → Browser Rendering**
- Distinguish **HTTP vs. HTTPS** & Status Codes (`200`, `404`, `500`)
- Configure **VS Code** (`Live Server`, `Prettier`, `Auto Save`)
- Build & inspect your first **HTML5** page in **Chrome DevTools**
- **Visual Layout:** 5 numbered icon pills.

---

## Slide 3: Today's Agenda (165 Min)
| Block | Time | Focus |
|---|---|---|
| 1 | `00–15m` | Computing Basics & Course Roadmap |
| 2 | `15–55m` | Client, Server, DNS & HTTP/HTTPS |
| 3 | `55–105m` | VS Code Setup + 3 Live Demos |
| 4 | `105–150m` | Hands-On Practice (`EXERCISES.md`) |
| 5 | `150–165m` | Recap, 5-Q Quiz & Homework |

---

## Slide 4: Day 0 Check — Computing Basics
- **File Extensions:** `.jpg` ≠ `.txt` ≠ `.html` (Enable visible extensions!)
- **Project Folders:** Keep work inside `mern-course/day-001/`
- **Browser ≠ Search Engine:** Chrome displays pages; Google searches them
- **Visual Layout:** 3-column comparison cards.

---

## Slide 5: Introduction — The 1-Second Mystery
- You type `amazon.in` and press **Enter**
- Under 1 second later: text, images, and prices appear
- *Where did those files come from?*
- **Visual Layout:** Large centered prompt with browser address bar graphic.

---

## Slide 6: Why This Topic Matters
- **MERN = Full Stack:** Frontend (Client) + Backend (Server) + Database
- Every bug in web development happens on the **Client**, the **Network**, or the **Server**
- Understanding this flow makes debugging 10× faster
- **Visual Layout:** 3-box horizontal flow (`Client` → `Network` → `Server`).

---

## Slide 7: Real-World Analogy — The Restaurant
```text
  [ You (User) ]  ──Order──▶  [ Waiter (Browser/HTTP) ]  ──▶  [ Kitchen (Server) ]
  [    Table   ]  ◀──Dish───  [      Response         ]  ◀──  [ Prepares Files   ]
```
- Your browser does **not** store websites; it requests them on demand.

---

## Slide 8: Core Concepts — IP Address & DNS
- **IP Address:** Computer's numerical street address (`142.250.190.46`)
- **DNS (Domain Name System):** The internet's Contacts app
- Translates `google.com` → `142.250.190.46` automatically
- **Visual Layout:** Smartphone Contact card ("Mom" → `+91-98...`) next to DNS card (`google.com` → `142.250.190.46`).

---

## Slide 9: Technical Explanation — URL Anatomy & HTTP/HTTPS
```text
https://www.msrportal.com/courses/mern?day=1
└──┬──┘ └────────┬────────┘ └─────┬─────┘ └─┬─┘
Protocol      Domain            Path     Query
```
- **HTTP:** Plain rules | **HTTPS:** Encrypted (Padlock 🔒)
- **Status Codes:** `200 OK` | `404 Not Found` | `500 Server Error`

---

## Slide 10: Syntax — Your First HTML5 Boilerplate
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>My First Webpage</title>
  </head>
  <body>
    <h1>Hello, MERN World!</h1>
    <p>Built on Day 1.</p>
  </body>
</html>
```
- **Tip:** Type `!` + `Tab` in VS Code (Emmet).

---

## Slide 11: Live Demonstration — VS Code & Live Server
- Install **Live Server** & **Prettier**
- Turn on **File → Auto Save**
- Right-click `index.html` → **Open with Live Server**
- URL becomes `http://127.0.0.1:5500/index.html`

---

## Slide 12: Code Walkthrough — `<head>` vs `<body>`
- `<!DOCTYPE html>` → Activates HTML5 mode
- `<head>` → Invisible settings (`<title>` tab text, UTF-8, mobile viewport)
- `<body>` → Everything visible on screen (`<h1>`, `<p>`)
- **Visual Layout:** Split screen showing Code (`<title>`, `<h1>`) mapped to Chrome Tab & Viewport.

---

## Slide 13: Practical Scenario — DevTools (`F12`) & `404` Debug
- **Network Tab:** Watch `GET index.html` → `200 OK`
- Visit `/wrong.html` → Observe **`404 Not Found`** in red
- **Elements Tab:** Live-edit `<h1>` locally → Refresh (`Ctrl+R`) resets it!

---

## Slide 14: Common Mistakes
| ❌ Avoid | ✅ Do Instead |
|---|---|
| Double-clicking file (`file:///`) | Use **Live Server** (`http://127.0.0.1`) |
| Saving as `index.html.txt` | Enable file extensions |
| Spaces (`My Page.HTML`) | Lowercase (`my-page.html`) |
| Putting `<h1>` inside `<head>` | Put visible tags in `<body>` |

---

## Slide 15: Best Practices
- Name your main entry file `index.html`
- Use lowercase + hyphens for folders (`day-001`)
- Format with **Prettier** on save
- Always verify `https://` before entering passwords

---

## Slide 16: Hands-On Task (30 Min)
- Open `EXERCISES.md`
- **Problem 1 (Easy):** `welcome.html` with `<h1>` and two `<p>` tags
- **Problem 2 (Medium):** `roadmap.html` (4 MERN sections) + DevTools `200 OK` & Elements edit

---

## Slide 17: Challenge Problem (15 Min)
- **Problem 3:** Build **QuickCart** `launch.html`
- Explain **DNS, Client, Server, HTTPS** on the page
- Trigger & document both `200 OK` and `404 Not Found` in DevTools

---

## Slide 18: Daily Quiz (5 Questions)
- 5 minutes in `QUIZ.md`
- Covers: DNS, `404` status, DevTools local DOM, `<head>` vs `<body>`, Live Server
- Review Answer Key immediately together

---

## Slide 19: Summary — Top Takeaways
- **Client** requests; **Server** responds
- **DNS** maps domain names → **IP addresses**
- **HTTPS** encrypts traffic; `200` OK, `404` Missing, `500` Crash
- **VS Code + Live Server + DevTools** = Your daily MERN toolkit

---

## Slide 20: Homework & Next Lesson Preview
- **Homework (`HOMEWORK.md`):** *"My Dream Tech Company"* `index.html` + `OBSERVATIONS.txt`
- **Next Lesson (Day 2):** *HTML5 Text, Links (`<a>`), Images (`<img>`) & Relative File Paths*

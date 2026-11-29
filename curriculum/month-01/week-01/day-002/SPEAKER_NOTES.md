# SPEAKER NOTES — Day 2: HTML5 Text, Links, Images & File Paths

### Slide 1: Title Slide
- **What to say:** "Yesterday we built a single isolated page. Today we turn it into a real connected website with multiple pages, links, and images."
- **Transition:** "Let's check our 6 objectives for today."

### Slide 2: Today's Learning Objectives
- **How to explain:** Highlight that `../` relative paths and `alt` accessibility are skills they will use every single day in React and Next.js too.

### Slide 3: Today's Agenda
- **What to say:** "We'll do 40 minutes of concepts + whiteboard folder diagrams, then 50 minutes of live coding and debugging."

### Slide 4: Day 1 Revision
- **Question to ask:** "If Chrome DevTools Network tab shows `404` in red, what does that tell us?"

### Slide 5–6: Introduction & Why It Matters
- **What to say:** "Most Day 2 bugs aren't syntax errors—they're broken paths where the browser looks in the wrong folder."

### Slide 7: Real-World Analogy
- **How to explain:** Contrast a full GPS address (`https://...`) with relative directions from where you're standing (`../assets/avatar.svg`).

### Slide 8: Headings & Semantic Text
- **What to emphasize:** HTML is for **meaning**, not font size. Never use `<h4>` just to make text small.

### Slide 9: Hyperlinks (`<a>`) & Security
- **What to explain:** `target="_blank"` opens a new tab, and `rel="noopener noreferrer"` protects your original tab from `window.opener` attacks.

### Slide 10: Images (`<img>`) & `alt`
- **Classroom Activity:** Ask a student to close their eyes while you describe a picture—that description is `alt` text!

### Slide 11: Relative File Paths Cheat Sheet
- **Board Diagram:** Draw `index.html`, `assets/avatar.svg`, and `pages/about.html` on the board and trace `../` with arrows.

### Slide 12–14: Live Demos 1, 2 & 3
- **What to demonstrate:** In Demo 2, deliberately mistype `pages/abut.html` so students see a `404` in DevTools Network tab, then fix it.

### Slide 15–16: Common Mistakes & Best Practices
- **What to say:** Warn against Windows `\` backslashes and `C:\Users\...` paths that break on every other computer.

### Slide 17–18: Hands-On & Challenge
- **Trainer Action:** Walk around and check that students use `../` correctly in `cities/bengaluru.html`.

### Slide 19–20: Quiz, Summary & Homework
- **Transition:** "Tonight's homework upgrades your Bio Card into a 2-page portfolio—tomorrow we add semantic landmarks and tables!"

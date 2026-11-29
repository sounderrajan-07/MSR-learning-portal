# WEEKLY PROJECT — Month 1, Week 1
## Multi-Page Semantic HTML5 Developer Portfolio (GitHub Milestone)

- **Project ID:** Week 1 Capstone Outcome (Foundation for `P01` in Week 2)
- **Objective:** Combine all Week 1 skills (Days 1–6) into a clean, accessible, multi-page HTML5 Developer Portfolio hosted on GitHub—ready to be styled with CSS3 & Tailwind in Week 2.

### Required Pages & Files
```text
mern-week1-portfolio/
├── .gitignore
├── README.md
├── index.html          # Home: <header>, <nav>, Bio <figure>, Skills <ul>, Roadmap <table>, <footer>
├── assets/
│   └── avatar.svg
└── pages/
    ├── projects.html   # 2+ <article> project cards + external GitHub links
    └── contact.html    # Accessible <form method="post"> with <label>, inputs, <select>, <textarea>
```

### Mandatory Quality Checks
1. **Valid HTML5:** Proper `<!DOCTYPE html>`, `<html lang="en">`, UTF-8, viewport, unique `<title>`, and SEO `<meta name="description">`.
2. **Zero Broken Paths:** All relative links (`pages/...`, `../index.html`, `../assets/...`) return `200 OK` in DevTools Network tab.
3. **Accessibility:** One `<main>` per page, descriptive link text, `alt` on images, `<label for>` on every input, `aria-label` on `<nav>`.
4. **Git & GitHub:** Minimum 3 clean commits pushed to `main` on GitHub with a clear `README.md`.

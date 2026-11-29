# REQUIREMENTS

## Functional Requirements
1. **Home Page (`index.html`):** Displays developer name, role, captioned avatar (`<figure>`), About section, Skills list (`<ul>`), and a 6-month MERN Roadmap `<table>`.
2. **Projects Page (`pages/projects.html`):** Displays at least 3 `<article>` project cards with descriptions, tech lists, and safe external GitHub links.
3. **Contact Page (`pages/contact.html`):** Provides an accessible `<form method="post">` collecting `fullName`, `email`, `inquiryType` (`<select>`), `budget` (radio group), and `message` (`<textarea>`).
4. **Cross-Page Navigation:** Every page includes a `<header>` + `<nav>` linking seamlessly to all 3 pages using valid relative paths (`pages/...` and `../index.html`).

## Non-Functional Requirements
- **Zero `404` Errors:** All HTML links and `<img>` assets must return `200 OK` in Chrome DevTools Network tab.
- **Accessibility:** One `<main>` and one `<h1>` per page, `alt` on every image, explicit `<label for="...">` on every input, keyboard-navigable via `Tab`.
- **SEO & Social Sharing:** Unique `<title>`, `<meta name="description">`, and Open Graph (`og:title`, `og:description`) tags on every page.
- **Version Control & Hosting:** Tracked in Git (`.gitignore`, `README.md`, 4+ commits) and deployed live via GitHub Pages.

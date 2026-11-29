# UI DESIGN GUIDE (HTML5 Structural Wireframes)

> **Course Stage Note:** At Week 1, we use **pure semantic HTML5** without CSS (CSS3 & Tailwind CSS begin in Week 2 Day 7). Our UI quality is defined by **document hierarchy, readability, landmark structure, and mobile viewport scaling**.

## 1. Consistent Page Shell Across All 3 Pages
```text
┌──────────────────────────────────────────────┐
│ <header>                                     │
│   <h1>Site / Page Title</h1>                 │
│   <nav aria-label="Primary Navigation">      │
│     <ul> [Home] [Projects] [Contact] </ul>   │
│   </nav>                                     │
├──────────────────────────────────────────────┤
│ <main>                                       │
│   <section> ... </section>                   │
│   <section> ... </section>                   │
├──────────────────────────────────────────────┤
│ <footer>                                     │
│   Copyright + Quick Links                    │
└──────────────────────────────────────────────┘
```

## 2. Page-by-Page Wireframe Descriptions
- **`index.html`:** Top `<header>` + `<nav>`, Bio `<section>` with `<figure>` avatar (`120x120`) + `<strong>`/`<em>` summary, Skills `<section>` (`<ul>`), and 6-Month Roadmap `<section>` (`<table>` with `<thead>`/`<tbody>`).
- **`pages/projects.html`:** `<header>` + `<nav>`, 3 `<article>` cards (each with `<h2>` title, `<p>` summary, `<ul>` tech stack, and external GitHub link).
- **`pages/contact.html`:** `<header>` + `<nav>`, `<fieldset>`/`<legend>` form with stacked `<label>` + `<input>` pairs, `<select>`, radio group, `<textarea>`, and `<button type="submit">`.

## 3. Accessibility & Viewport Rules
- Always include `<meta name="viewport" content="width=device-width, initial-scale=1.0" />` so text remains readable on mobile screens without horizontal zooming.
- Maintain strict heading order (`h1` → `h2` → `h3`).

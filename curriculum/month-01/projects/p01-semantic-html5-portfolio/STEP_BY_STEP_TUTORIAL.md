# STEP-BY-STEP TUTORIAL (With Student Checkpoints)

> **How to Use This Guide:** Do **not** copy `COMPLETE_SOURCE_CODE/` blindly! Follow each phase below, understand *why* each line exists, and complete the **Student Checkpoints** yourself before checking the reference code.

---

### Phase 1–2: Planning & Architecture (15 Min)
1. Confirm your 3 pages (`index.html`, `pages/projects.html`, `pages/contact.html`) and how they link together.
2. Notice the **Data Flow**:
   - Navigation clicks trigger `HTTP GET` requests for `.html` files.
   - Images trigger `HTTP GET` requests for `assets/avatar.svg`.
   - The Contact form prepares a `POST` payload keyed by each input's `name` attribute.

---

### Phase 3: Project Setup (15 Min)
1. Create a folder `my-week1-portfolio/`, open it in VS Code, and open the Integrated Terminal (`Ctrl + ~`).
2. Run `pwd` to verify you are inside `my-week1-portfolio/`.
3. Run `git init`, create `.gitignore` (ignoring `.DS_Store`, `Thumbs.db`, `.env`), and save `assets/avatar.svg`.
4. **Commit 1:**
   ```bash
   git add .gitignore assets/
   git commit -m "chore: initialize portfolio repository and avatar asset"
   ```

---

### Phase 4: Build Core Pages (`index.html` & `pages/projects.html`) (45 Min)
1. In `index.html`, type `!` + `Tab` to create the HTML5 boilerplate.
2. Add `<header>` with your `<h1>` name and `<nav aria-label="Primary Navigation">` containing a `<ul>` with links to `index.html`, `pages/projects.html`, and `pages/contact.html`.
3. Add `<main>` with:
   - **About `<section>`:** `<figure>` wrapping `<img src="./assets/avatar.svg" alt="..." />` + `<figcaption>`.
   - **Skills `<section>`:** `<ul>` of your technical skills.
   - **Roadmap `<section>`:** `<table>` with `<thead>`, `<tbody>`, and `<th scope="col">`.
4. Add `<footer>` with copyright and `mailto:` link.

> **STUDENT CHECKPOINT 1 (Build `pages/projects.html` Yourself!):**
> Create `pages/projects.html` with the same `<header>`, `<nav>`, and `<footer>`—**but remember:** since `projects.html` is inside `pages/`, how must your `href` links change to reach `index.html` (`../index.html`) and `contact.html` (`contact.html`)? Add 3 `<article>` project cards and test every link in Live Server!

5. **Commit 2:**
   ```bash
   git add index.html pages/projects.html
   git commit -m "feat: add semantic home and projects pages"
   ```

---

### Phase 5: Contact Form & SEO/Open Graph Polish (40 Min)
1. Create `pages/contact.html` with `<form action="/contact" method="post">` inside `<main>`.
2. Why `method="post"`? So user emails and messages are never exposed in browser URLs.
3. Wrap fields inside `<fieldset>` + `<legend>`, and pair every control with `<label for="...">` + `id="..."` + `name="..."`:
   - `fullName` (`type="text"`, `required`, `minlength="2"`)
   - `email` (`type="email"`, `required`)
   - `inquiryType` (`<select>`, `required`)
   - `budget` (3 `radio` buttons all sharing `name="budget"`)
   - `message` (`<textarea rows="4" minlength="15" required>`)

> **STUDENT CHECKPOINT 2 (SEO & Social Previews):**
> Without looking at `COMPLETE_SOURCE_CODE/`, add `<meta name="description">`, `og:title`, and `og:description` inside `<head>` on **all 3 pages** with unique text per page!

4. **Commit 3:**
   ```bash
   git add pages/contact.html index.html pages/projects.html
   git commit -m "feat: add accessible contact form and SEO meta tags"
   ```

---

### Phase 6–8: Testing, Deployment & Docs (35 Min)
1. Follow `TESTING_GUIDE.md` (check DevTools Network `200 OK`, `Tab` keyboard navigation, and Lighthouse >= 90).
2. Follow `DEPLOYMENT_GUIDE.md` to publish on **GitHub Pages**.
3. Update `README.md` with your live URL and make your final commit!

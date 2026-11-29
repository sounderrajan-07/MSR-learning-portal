# WEEKLY ANSWER KEY — Month 1, Week 1
## Complete Answers, Explanations & Evaluation Criteria

- **Total Marks:** 30 | **Pass Threshold:** 21 / 30 (70%)

---

### Section A: MCQs (5 × 1 = 5 Marks)
1. **B — DNS (Domain Name System)**
   - *Explanation:* Computers route traffic using numerical IP addresses; DNS translates human domain names into IPs.
2. **B — `../assets/logo.svg`**
   - *Explanation:* Because `contact.html` is inside `pages/`, `../` moves up one level to the root, then enters `assets/`. Always use forward slashes `/`.
3. **C — `<main>`**
   - *Explanation:* `<main>` marks the dominant unique content of the page for screen readers and landmarks.
4. **C — `name`**
   - *Explanation:* Without `name`, browsers omit the field from the submitted form payload.
5. **D — `git commit -m "message"`**
   - *Explanation:* `git add .` stages changes; `git commit` records the permanent local snapshot.

---

### Section B: Output / Behaviour Prediction (3 × 2 = 6 Marks)
6. **Answer:** After refresh, **`Hello`** reappears (not `Updated`), and the Network tab logs **`200 OK`** (or `304 Not Modified`).
   - *Explanation:* DevTools Elements edits only modify the browser's temporary local DOM in memory; refreshing re-fetches the original file from Live Server.
7. **Answer:** The form **does not submit**. Chrome blocks submission and focuses the `email` input with a native tooltip (`"Please fill out this field."`). Even if `email` is filled, `"123"` fails `minlength="6"`.
8. **Answer:** **All three radio buttons stay selected at the same time** instead of acting mutually exclusive, because they have different `name` attributes (`tier1`, `tier2`, `tier3`). Giving all three `name="tier"` fixes it.

---

### Section C: Debugging Questions (2 × 2 = 4 Marks)
9. **Answer:**
   - *Bug 1:* `<h3>` is placed directly inside `<ul>` (only `<li>` may be direct children of `<ul>`).
   - *Bug 2:* A heading should sit *above* the `<ul>` (or inside an `<li>`), not as a bare child of `<ul>`.
   - *Fix:*
     ```html
     <h3>Core Skills</h3>
     <ul>
       <li>HTML5</li>
       <li>Git</li>
     </ul>
     ```
10. **Answer:** They skipped the **Staging** step (`git add`).
    - *Fix:* Run `git add about.html` (or `git add .`), then `git commit -m "add bio"`.

---

### Section D: Conceptual Questions (2 × 2.5 = 5 Marks)
11. **Answer:** Live Server serves files over `http://127.0.0.1:5500`, enabling real HTTP `GET` requests, `200`/`404` status inspection, auto-reload, and avoiding `file://` restrictions. `https://` encrypts traffic with TLS/SSL so passwords cannot be read in transit on public Wi-Fi.
12. **Answer:** Native validation gives users instant feedback before a network round-trip (great UX), but anyone can open DevTools (`F12`), delete `required`, or send raw requests via Postman. True security requires server-side validation (Month 3).

---

### Section E: Scenario-Based Questions (2 × 3 = 6 Marks)
13. **Answer:** Missing SEO & **Open Graph** `<meta>` tags in `<head>`. Add:
    ```html
    <meta name="description" content="Portfolio of Aarav Patel, MERN Stack Developer." />
    <meta property="og:title" content="Aarav Patel | MERN Developer" />
    <meta property="og:description" content="Explore my Week 1–24 full-stack projects." />
    ```
14. **Answer:**
    - (1) Add a descriptive `title` attribute to the `<iframe>` (e.g., `<iframe title="MERN Course Intro Video" ...>`).
    - (2) Replace `"Click here"` with descriptive destination text (e.g., `"View Project Source Code"`).

---

### Section F: Short Coding Question (1 × 4 = 4 Marks)
15. **Model Solution:**
```html
<nav aria-label="Primary">
  <ul>
    <li><a href="index.html">Home</a></li>
    <li><a href="pages/contact.html">Contact</a></li>
  </ul>
</nav>

<section>
  <h2>Developer Profile</h2>
  <figure>
    <img src="assets/avatar.svg" alt="Profile avatar" width="120" height="120" />
    <figcaption>Aarav Patel — MERN Trainee</figcaption>
  </figure>
</section>
```
- **Alternative Valid Approach:** Wrapping `<nav>` inside `<header>` is also valid and recommended when building a full page.
- **Evaluation Criteria (4 Marks):** `aria-label` on `<nav>` (1m), `<ul><li><a>` structure (1m), `<figure>` + `<figcaption>` (1m), `<img>` with `alt` (1m).

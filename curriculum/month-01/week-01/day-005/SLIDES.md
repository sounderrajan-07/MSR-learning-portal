# SLIDES — Day 5: Multimedia, SEO Meta Tags & Accessibility Basics
**Deck Metadata:** 20 Slides | Duration: 2.5–3 Hours | Theme: Clean Light/Indigo Educational

---
## Slide 1: Title Slide
- **Title:** Multimedia, SEO Meta Tags & Accessibility Basics
- **Subtitle:** Month 1 • Week 1 • Day 5 | Full Stack MERN Training

---
## Slide 2: Today's Learning Objectives
- Pair images & diagrams with captions using `<figure>` and `<figcaption>`
- Embed `<audio>`, `<video>`, and `<iframe>` safely (`title`, `loading="lazy"`)
- Write Google SEO `<meta name="description">` and Open Graph (`og:`) tags
- Apply keyboard (`Tab`) & screen-reader Accessibility (`a11y`) rules
- Audit pages using **Chrome DevTools Lighthouse**

---
## Slide 3: Today's Agenda (165 Min)
| Block | Time | Focus |
|---|---|---|
| 1 | `00–15m` | Day 4 Revision & Link Preview Mystery |
| 2 | `15–55m` | Multimedia, SEO, Open Graph & Accessibility |
| 3 | `55–105m` | 3 Live Demos + Live Lighthouse Audit |
| 4 | `105–150m` | Hands-On Practice (`EXERCISES.md`) |
| 5 | `150–165m` | Recap, 5-Q Quiz & Homework |

---
## Slide 4: Day 4 Revision
- `<label for="x">` + `id="x"` + `name="x"` on every form control
- `method="post"` for sensitive forms; native validation = UX

---
## Slide 5: Introduction — Making Sites Discoverable & Inclusive
- When you paste a link on WhatsApp or LinkedIn, a rich preview card appears
- When a blind user visits your site, a screen reader reads it aloud
- Today we make our HTML5 pages **both discoverable (SEO) and inclusive (`a11y`)**!

---
## Slide 6: Why This Topic Matters
- Google Search relies on `<title>`, `<meta name="description">`, and semantic headings
- Accessible sites serve 100% of users (including keyboard-only & screen-reader users)

---
## Slide 7: Real-World Analogy — Wheelchair Ramps & Braille Signs
- A wheelchair ramp helps wheelchair users, parents with strollers, and delivery workers alike
- **Accessible HTML** helps screen readers, keyboard users, mobile browsers, and Google bots alike!

---
## Slide 8: Core Concepts — `<figure>` & `<figcaption>`
```html
<figure>
  <img src="./assets/avatar.svg" alt="Aarav Patel avatar" width="120" height="120" />
  <figcaption>Figure 1: Aarav Patel — MERN Trainee</figcaption>
</figure>
```
- Semantically binds an illustration/diagram to its visible caption

---
## Slide 9: Technical Explanation — `<audio>`, `<video>` & `<iframe>`
- Always include `controls` and `preload="metadata"` on `<audio>` / `<video>` (avoid `autoplay` with sound!)
- Always add `title="..."` and `loading="lazy"` on `<iframe>` for screen readers & speed

---
## Slide 10: Syntax — SEO & Open Graph (`<head>`)
```html
<meta name="description" content="Portfolio of Aarav Patel, MERN Developer." />
<meta property="og:title" content="Aarav Patel | MERN Developer" />
<meta property="og:description" content="Explore my Week 1-24 projects." />
<meta property="og:type" content="website" />
```
- `description` = Google Search snippet | `og:` = WhatsApp / LinkedIn preview card

---
## Slide 11: 5 Quick Accessibility (`a11y`) Wins
1. Set `<html lang="en">`
2. Write meaningful `alt` on every `<img>`
3. Pair `<label for>` with every `<input>`
4. Add `title` on every `<iframe>` and `aria-label` on `<nav>`
5. Never write `"Click here"` — describe the destination!

---
## Slide 12: Live Demo 1 — Figure & Embedded Media
- `CODE/demo-1-figure-media/index.html`
- Captioned `<figure>` + lazy-loaded `<iframe>` with `title`

---
## Slide 13: Live Demo 2 — SEO & Open Graph `<head>`
- `CODE/demo-2-seo-head/index.html`
- Inspecting `<meta>` tags in Chrome DevTools Elements tab

---
## Slide 14: Live Demo 3 — 100/100 Lighthouse Portfolio
- `CODE/demo-3-accessible-portfolio/index.html`
- Running **DevTools → Lighthouse → Accessibility & SEO** live!

---
## Slide 15: Common Mistakes
| ❌ Avoid | ✅ Do Instead |
|---|---|
| `<a href="cv.pdf">Click here</a>` | `<a href="cv.pdf">Download Resume PDF</a>` |
| `<iframe>` without `title` | Add `title="Campus Map"` |
| Missing `<html lang="en">` | Always declare `lang="en"` |
| Keyword stuffing in `meta description` | Write a clear 140–160 char summary |

---
## Slide 16: Best Practices
- Test your entire page using only **`Tab`** and **`Enter`** keys
- Run **Lighthouse** before pushing any project to GitHub
- Keep media players user-controlled (`controls`, no forced `autoplay`)

---
## Slide 17: Hands-On Practice (30 Min)
- Open `EXERCISES.md` in `day-005/`
- **Easy:** `diagram.html` with `<figure>` + `<figcaption>`
- **Medium:** `article.html` with SEO + Open Graph tags & descriptive links

---
## Slide 18: Challenge Problem (15 Min)
- **Problem 3:** Fix 4 intentional accessibility bugs in `broken-a11y.html` until **Lighthouse** reaches 100 Accessibility

---
## Slide 19: Daily Quiz & Summary
- Complete 5 questions in `QUIZ.md`
- **Top Takeaways:** `<figure>`, `iframe title`, `meta description`, `og:` tags, `Tab` testing, Lighthouse

---
## Slide 20: Homework & Next Lesson Preview
- **Homework (`HOMEWORK.md`):** Add SEO, Open Graph & `<figure>` to your Portfolio + record Lighthouse scores
- **Tomorrow (Day 6):** *Git & GitHub Fundamentals — Saving & Publishing Your Week 1 Portfolio!*

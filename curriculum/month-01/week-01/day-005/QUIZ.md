# DAILY QUIZ — Day 5: Multimedia, SEO Meta Tags & Accessibility Basics

## Part A: Questions
1. **[MCQ]** Which `<meta>` tag provides the 2-line summary shown under your website title in Google Search?
   - A) `<meta charset="UTF-8">`  B) `<meta name="description" content="...">`  C) `<meta name="viewport">`  D) `<title>`
2. **[Identify the Error]** Why is `<a href="mern.pdf">Click here</a>` bad for accessibility?
3. **[True / False]** `<figcaption>` is used inside `<figure>` to give an image or diagram a semantic caption.
4. **[MCQ]** Which attribute should every `<iframe>` include so screen readers can announce what is embedded?
   - A) `alt`  B) `title`  C) `name`  D) `for`
5. **[Short Answer]** What do Open Graph (`og:title`, `og:description`) tags do when you share a URL on WhatsApp or LinkedIn?

## Part B: Answer Key
1. **B (`<meta name="description">`)**
2. Screen readers often list all links out of context; `"Click here"` gives zero information about where the link goes. Use `"Download MERN Syllabus PDF"` instead.
3. **True**
4. **B (`title`)** — `<img>` uses `alt`; `<iframe>` uses `title`.
5. Social platforms read `og:` tags to build rich link preview cards (title, summary, and thumbnail).

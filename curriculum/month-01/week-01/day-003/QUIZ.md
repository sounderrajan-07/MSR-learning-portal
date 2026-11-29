# DAILY QUIZ — Day 3: Lists, Tables & Semantic HTML5 Structure

## Part A: Questions
1. **[MCQ]** Which HTML element represents the dominant, unique content of a webpage (and should appear only once per page)?
   - A) `<section>`  B) `<main>`  C) `<div>`  D) `<article>`
2. **[True / False]** Using `<table>` to create a 2-column sidebar layout for your website is a modern best practice.
3. **[Identify the Error]** What is wrong with `<ul><h3>Skills</h3><li>HTML</li></ul>`?
4. **[MCQ]** Which attribute on `<th>` tells screen readers that the header applies to a column?
   - A) `type="col"`  B) `scope="col"`  C) `for="col"`  D) `col="true"`
5. **[Short Answer]** Give 2 benefits of using `<header>`, `<nav>`, `<main>`, and `<footer>` instead of `<div>` everywhere.

## Part B: Answer Key
1. **B (`<main>`)**
2. **False** — Tables are strictly for 2D tabular data; CSS Flexbox/Grid are used for layout.
3. `<h3>` cannot be a direct child of `<ul>`; only `<li>` elements may be direct children of `<ul>`/`<ol>`.
4. **B (`scope="col"`)**
5. (1) Screen readers can jump directly to landmarks (`<nav>`, `<main>`); (2) Search engines (SEO) and developers understand page structure immediately.

# SOLUTIONS — Day 5: Multimedia, SEO Meta Tags & Accessibility Basics

## Solution 1 — Easy (`diagram.html`)
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Client-Server Diagram</title>
  </head>
  <body>
    <main>
      <h1>How HTTP Works</h1>
      <figure>
        <img src="./client-server.svg" alt="Browser sending HTTP GET request to Server" width="320" height="120" />
        <figcaption>Figure 1: Client sends an HTTP GET request; Server replies with 200 OK.</figcaption>
      </figure>
    </main>
  </body>
</html>
```

## Solution 2 — Medium (`article.html`)
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Why Semantic HTML Matters | DevBlog</title>
    <meta name="description" content="Learn how semantic HTML5 improves SEO, accessibility, and maintainability for MERN developers." />
    <meta name="author" content="Aarav Patel" />
    <meta property="og:title" content="Why Semantic HTML Matters" />
    <meta property="og:description" content="A beginner guide to HTML5 landmarks and accessibility." />
  </head>
  <body>
    <main>
      <article>
        <h1>Why Semantic HTML5 Matters</h1>
        <p>Using landmarks like main, nav, and article helps screen readers and search bots.</p>
        <p><a href="https://developer.mozilla.org/en-US/docs/Glossary/Semantics" target="_blank" rel="noopener noreferrer">Read the MDN Semantics Guide</a></p>
      </article>
    </main>
  </body>
</html>
```

## Solution 3 — Challenge (Fixed Accessibility Page)
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Accessible Media Page</title>
    <meta name="description" content="Fixed accessibility example passing Lighthouse." />
  </head>
  <body>
    <main>
      <h1>Accessible Campus Tour</h1>
      <img src="./campus.svg" alt="MSR Training Campus entrance illustration" width="240" height="120" />
      <iframe
        title="Campus Location Map"
        src="about:blank"
        loading="lazy"
        width="300"
        height="150"
      ></iframe>
      <p><a href="syllabus.html">View the Full 24-Week MERN Syllabus</a></p>
    </main>
  </body>
</html>
```

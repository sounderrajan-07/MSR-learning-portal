# SOLUTIONS — Day 2: HTML5 Text, Links, Images & File Paths

## Solution 1 — Easy (`book.html`)
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Book Summary</title>
  </head>
  <body>
    <h1>Atomic Habits</h1>
    <h2>Overview</h2>
    <p>
      Written by <em>James Clear</em>, this book explains how
      <strong>tiny 1% daily improvements</strong> compound into remarkable results.
    </p>
    <hr />
    <h2>Key Quote</h2>
    <p>
      You do not rise to the level of your goals.<br />
      You fall to the level of your systems.
    </p>
  </body>
</html>
```

## Solution 2 — Medium (`index.html` & `pages/details.html`)
```html
<!-- index.html -->
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Home</title>
  </head>
  <body>
    <h1>Home Page</h1>
    <p><a href="pages/details.html">Go to Details</a></p>
    <p>
      <a href="https://developer.mozilla.org" target="_blank" rel="noopener noreferrer">
        Visit MDN Web Docs
      </a>
    </p>
  </body>
</html>
```
```html
<!-- pages/details.html -->
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Details</title>
  </head>
  <body>
    <h1>Details Page</h1>
    <p><a href="../index.html">Back to Home</a></p>
  </body>
</html>
```

## Solution 3 — Challenge (`travel-guide/cities/bengaluru.html`)
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Bengaluru Guide</title>
  </head>
  <body>
    <h1>Bengaluru — Silicon Valley of India</h1>
    <img src="../assets/landmark.svg" alt="Bengaluru tech skyline illustration" width="180" height="120" />
    <p>Home to vibrant startups, parks, and developer communities.</p>
    <p><a href="../index.html">Back to Travel Guide Home</a></p>
  </body>
</html>
```
- **Key Takeaway:** Because `bengaluru.html` sits inside `cities/`, both `index.html` and `assets/landmark.svg` require `../` to step up one folder first.

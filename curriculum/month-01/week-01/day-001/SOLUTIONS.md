# SOLUTIONS — Day 1: How the Web Works, VS Code & DevTools Setup

---

## Solution 1 — Easy: Your First Valid HTML5 Page

### Complete Code (`exercise-1/welcome.html`)
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>My Coding Journey - Day 1</title>
  </head>
  <body>
    <h1>Aarav Patel</h1>
    <p>
      I am starting my programming journey from scratch with zero prior coding
      experience.
    </p>
    <p>
      My goal for Month 1 is to master HTML5, CSS3, Tailwind CSS, and core
      JavaScript to build my first interactive Todo application.
    </p>
  </body>
</html>
```

### Explanation
- `<!DOCTYPE html>` activates HTML5 mode.
- `<title>` inside `<head>` sets the browser tab label.
- `<h1>` and both `<p>` tags are placed inside `<body>` so they render on screen.

### Expected Output
- Browser tab shows `My Coding Journey - Day 1`.
- Page shows **Aarav Patel** in bold heading text followed by two paragraphs.

### Alternative Approach
- You can name the file `index.html` instead of `welcome.html` if it is the main entry file of a folder, so visiting `http://127.0.0.1:5500/exercise-1/` loads it automatically.

---

## Solution 2 — Medium: Multi-Section Course Roadmap & DevTools Edit

### Complete Code (`exercise-2/roadmap.html`)
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>MERN Stack Overview</title>
  </head>
  <body>
    <h1>The MERN Stack Roadmap</h1>

    <h2>MongoDB</h2>
    <p>
      MongoDB is our Database. It runs on the backend/server side and stores
      application data like users, courses, and orders.
    </p>

    <h2>Express.js</h2>
    <p>
      Express.js runs on the Server. It receives HTTP requests from the client
      and sends back structured responses.
    </p>

    <h2>React</h2>
    <p>
      React runs on the Client (the user's browser). It builds fast, interactive
      user interfaces.
    </p>

    <h2>Node.js</h2>
    <p>
      Node.js is the runtime that executes JavaScript on the Server outside the
      browser.
    </p>
  </body>
</html>
```

### Explanation
- Uses one `<h1>` for the main page title and `<h2>` for each major section, establishing proper heading hierarchy.
- In Chrome DevTools **Network** tab (`F12`), refreshing shows `roadmap.html` with Method `GET` and Status `200 OK`.
- Editing `<h1>` in **Elements** only mutates the browser's temporary in-memory DOM; pressing `Ctrl+R` re-fetches the original file from Live Server.

---

## Solution 3 — Challenge: Product Launch Page & HTTP Status Investigation

### Complete Code (`exercise-3/launch.html`)
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>QuickCart | Coming Soon</title>
  </head>
  <body>
    <h1>QuickCart — Groceries in 10 Minutes</h1>

    <h2>Why QuickCart?</h2>
    <p>
      QuickCart connects neighborhood dark stores directly to your doorstep with
      real-time order tracking.
    </p>
    <p>
      Browse fresh produce, dairy, and daily essentials from any phone or
      laptop browser.
    </p>

    <h2>How Our Website Works</h2>
    <p>
      When a customer visits https://quickcart.in/offers, their browser (Client)
      uses DNS to find QuickCart's Server IP address, opens an encrypted HTTPS
      connection, and receives the offers page with an HTTP 200 OK response.
    </p>

    <!--
      DevTools Observation:
      - Visiting /launch.html returned Status 200 OK because the file exists on Live Server.
      - Visiting /missing-page.html returned Status 404 Not Found because the server is running,
        but no file named missing-page.html exists at that path.
    -->
  </body>
</html>
```

### Explanation
- Demonstrates both valid HTML5 structure and practical understanding of `200 OK` vs `404 Not Found` in the Network tab.
- The HTML comment (`<!-- ... -->`) documents the observation without cluttering the visible page.

# DAILY QUIZ — Day 1: How the Web Works, VS Code & DevTools Setup

## Part A: Student Questions (5 Questions)

1. **[MCQ]** What is the main job of **DNS (Domain Name System)**?
   - A) Encrypt passwords before sending them over Wi-Fi
   - B) Translate human-readable domain names (like `google.com`) into IP addresses
   - C) Style HTML headings with colors and fonts
   - D) Store your browser's bookmarks locally

2. **[Scenario / Status Code]** You type `http://127.0.0.1:5500/about.html` in Chrome, and the **Network** tab shows status **`404`**. What does this mean?
   - A) Your internet connection is completely offline
   - B) The server crashed internally
   - C) The server is reachable, but `about.html` does not exist at that path
   - D) The page loaded successfully

3. **[True / False]** If you double-click a heading in Chrome DevTools **Elements** tab and change the text, everyone else visiting that website on the internet will immediately see your change.
   - A) True
   - B) False

4. **[Identify the Error]** Look at this HTML snippet. Why won't `"Welcome!"` appear on the webpage, and what else is wrong?
   ```html
   <!DOCTYPE html>
   <html>
     <head>
       <title>Day 1</title>
       <h1>Welcome!</h1>
     </head>
     <body></body>
   </html>
   ```

5. **[Short Answer]** Why do we use **VS Code Live Server** (`http://127.0.0.1:5500`) instead of double-clicking `index.html` (`file:///...`)?

---

## Part B: Answer Key & Explanations

1. **Answer:** **B** — *Explanation:* Computers route traffic using numerical IP addresses (e.g., `142.250.190.46`). DNS acts as the internet's phonebook, converting domain names into IP addresses.
2. **Answer:** **C** — *Explanation:* `404 Not Found` means the server received your request, looked for `about.html`, and could not find it (`200` = OK, `500` = server crash).
3. **Answer:** **B (False)** — *Explanation:* Chrome DevTools **Elements** edits only modify the temporary copy of the page inside *your* browser's memory. Refreshing (`Ctrl+R`) restores the server's original file.
4. **Answer:** `<h1>Welcome!</h1>` is placed inside `<head>` instead of `<body>`. *Explanation:* `<head>` holds invisible metadata (like `<title>`). All visible page content must be placed inside `<body>...</body>`.
5. **Answer:** Live Server runs a local HTTP server, allowing us to test real HTTP `GET` requests, status codes (`200`/`404`), auto-refresh on save, and avoids `file://` restrictions that break scripts and API calls later in the course.

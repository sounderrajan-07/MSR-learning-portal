# Day 1 Runnable Code Demos
## How the Web Works, VS Code & DevTools Setup

### Folder Structure
```text
CODE/
├── README.md
├── demo-1-hello-web/
│   └── index.html
├── demo-2-devtools-lab/
│   └── index.html
└── demo-3-bio-card/
    └── index.html
```

### Prerequisites
- **Google Chrome** (or Edge/Firefox)
- **Visual Studio Code** with the **Live Server** extension (`ritwickdey.LiveServer`)

### How to Run
#### Option A: VS Code Live Server (Recommended for Beginners)
1. Open the `CODE/` folder in VS Code (`File → Open Folder`).
2. Navigate to `demo-1-hello-web/index.html` (or Demo 2 / Demo 3).
3. Right-click `index.html` → **Open with Live Server** (or click **Go Live** in the bottom-right status bar).
4. Chrome opens at `http://127.0.0.1:5500/demo-1-hello-web/index.html`.

#### Option B: Local HTTP Server via Terminal
Run inside `CODE/`:
```bash
npx --yes serve .
```
Then open `http://localhost:3000/demo-1-hello-web/`.

### Expected Output
- **Demo 1:** Displays `"Welcome to Full Stack MERN Development!"` and an explanation paragraph.
- **Demo 2:** Displays the DevTools Lab page; opening `F12 → Network` and refreshing shows `GET` `200 OK`.
- **Demo 3:** Displays a structured Bio Card (`Aarav Patel`) with `About Me` and `Today's Tech Checklist`.

### Troubleshooting
- **Address bar shows `file:///...`:** You double-clicked the file instead of using Live Server. Close the tab and use **Open with Live Server**.
- **Network tab is empty:** Press `F12` → click **Network** → press `Ctrl+R` (Refresh) to capture the request.
- **Seeing `404 Not Found`:** Check the spelling of the folder/filename in the URL bar.

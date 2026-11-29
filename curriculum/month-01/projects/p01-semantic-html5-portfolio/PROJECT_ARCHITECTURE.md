# PROJECT ARCHITECTURE

## Client–Server Static Web Architecture (Week 1)
```text
┌─────────────────────────┐       HTTP GET (/index.html, /pages/*, /assets/*)       ┌─────────────────────────────┐
│  User's Browser         │ ──────────────────────────────────────────────────────▶ │  Static Web Server          │
│  (Client)               │                                                         │  - Local: VS Code LiveSrv   │
│  - Parses HTML5 DOM     │ ◀────────────────────────────────────────────────────── │  - Prod: GitHub Pages       │
│  - Enforces Form Rules  │       HTTP 200 OK (HTML / SVG) or 404 Not Found         └─────────────────────────────┘
└─────────────────────────┘
```

## Key Architectural Decisions
1. **Relative Path Independence:** Using `pages/...` and `../` ensures the site works identically on `http://127.0.0.1:5500/` and `https://username.github.io/repo-name/`.
2. **Separation of Concerns:** HTML5 handles structure and meaning today; Week 2 will attach external CSS stylesheets without rewriting the HTML landmarks.
3. **Git Snapshot Discipline:** Every feature page is committed incrementally so errors can be traced cleanly.

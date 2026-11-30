# Day 136 Code Demos — Writing a Pro README, Architecture Diagrams & Env Docs

### Program 1: Pro README Structure Template
```markdown
# Project Name
> One-line value proposition + **Live Demo:** https://...

## Tech Stack
React, Tailwind CSS, Node.js, Express, PostgreSQL/MongoDB

## Demo Credentials
- Student: student@demo.com / Student@123

## Local Setup
1. `cp .env.example .env`
2. `npm install && npm run dev`
```
- **Expected Output:** `Recruiter-ready README structure.`
- **Explanation:** Makes it effortless for evaluators to try your project.

### Program 2: Mermaid Architecture Block
```markdown
```mermaid
flowchart LR
  Browser[React + Vite] -->|"/api/v1/*"| API[Express Serverless]
  API --> DB[(Neon PostgreSQL)]
```
```
- **Expected Output:** `Renders visual system diagram directly inside GitHub README.`
- **Explanation:** GitHub natively renders Mermaid fenced blocks.

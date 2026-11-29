# API DESIGN (HTTP Static Delivery & Form Contract)

> **Course Stage Note:** In Week 1, our server is **VS Code Live Server** (locally) and **GitHub Pages** (in production). Both are **Static HTTP File Servers**—they respond to `GET` requests for `.html` and `.svg` files.

## 1. Active HTTP Endpoints (Week 1)
| Method | Path | Served By | Success Status | Error Status |
|---|---|---|---|---|
| `GET` | `/index.html` (or `/`) | Live Server / GitHub Pages | `200 OK` | `404 Not Found` |
| `GET` | `/pages/projects.html` | Live Server / GitHub Pages | `200 OK` | `404 Not Found` |
| `GET` | `/pages/contact.html` | Live Server / GitHub Pages | `200 OK` | `404 Not Found` |
| `GET` | `/assets/avatar.svg` | Live Server / GitHub Pages | `200 OK` | `404 Not Found` |

## 2. Contact Form Submission Contract (Preview for Month 3 Express API)
In `pages/contact.html`, the form is configured with `action="/contact" method="post"`:
- **Why `POST`?** Never use `GET` for personal user submissions so emails and messages are not leaked in browser history/URLs.
- **Expected Payload Keys (from `name` attributes):**
  `{ fullName, email, inquiryType, budget, message }`
- *(In Week 1, submitting `/contact` against Live Server shows how a `POST` request is sent in DevTools; in Month 3, we will build the Express `POST /api/v1/contact` route to receive and save it!)*

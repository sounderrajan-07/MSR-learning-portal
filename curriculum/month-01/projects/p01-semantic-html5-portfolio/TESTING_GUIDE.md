# TESTING GUIDE

Run these 5 manual verification checks using **VS Code Live Server** and **Chrome DevTools (`F12`)**:

1. **HTTP Status & Path Check (Network Tab):**
   - Open `index.html`, `pages/projects.html`, and `pages/contact.html` with `Network` tab open.
   - Verify every `.html` and `avatar.svg` request returns **`200 OK`** (zero `404` red entries).
2. **Cross-Page Navigation Test:**
   - Click `Home → Projects → Contact → Home` and verify every relative link resolves cleanly.
3. **External Link Security Check:**
   - Inspect external links in `Elements` tab; confirm `target="_blank" rel="noopener noreferrer"`.
4. **Form Validation & Keyboard Test:**
   - On `pages/contact.html`, submit empty → verify Chrome blocks submission.
   - Enter `"ab"` in email → verify browser rejects invalid email.
   - Press `Tab` repeatedly from top of page → verify you can reach every link, input, radio, select, and submit button without a mouse.
5. **Lighthouse Audit:**
   - Open `DevTools → Lighthouse → Analyze page load` (Accessibility + SEO). Target **>= 90** on all 3 pages.

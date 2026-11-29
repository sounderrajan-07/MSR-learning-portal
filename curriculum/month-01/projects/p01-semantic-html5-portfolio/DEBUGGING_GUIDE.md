# DEBUGGING GUIDE

| Symptom | Root Cause | How to Diagnose (`F12`) | Fix |
|---|---|---|---|
| Clicking **Home** from `pages/contact.html` gives `404` | Missing `../` in `href="index.html"` | Network tab shows `/pages/index.html (404)` | Change to `href="../index.html"` |
| Avatar image shows broken icon | Wrong relative path or backslash `\` | Network tab shows `404` on image | Use `./assets/avatar.svg` (root) or `../assets/avatar.svg` (`pages/`) |
| Clicking `<label>` does not focus `<input>` | `for` and `id` do not match | Inspect `<label>` and `<input>` in Elements tab | Make `for="email"` match `id="email"` |
| All 3 radio buttons stay checked | Each `<input type="radio">` has a different `name` | Inspect `name` attributes in Elements tab | Give all 3 the exact same `name="budget"` |
| `git push` rejected or empty repo | `git init` run in wrong directory or forgot `git add .` | Run `pwd` and `git status` | `cd` into project root, `git add .`, `git commit` |

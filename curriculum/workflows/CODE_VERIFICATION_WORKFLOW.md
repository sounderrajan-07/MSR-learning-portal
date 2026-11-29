# CODE VERIFICATION WORKFLOW
## Mandatory Verification Before Marking `CODE VERIFIED`

### 1. Scope
Applies to every daily `CODE/` folder, `SOLUTIONS.md` runnable snippets, and all `P01`–`P21` project repositories.

### 2. Verification Steps by Stack
1. **HTML/CSS/Static JS (Month 1):**
   - Validate HTML structure (proper `<!DOCTYPE html>`, semantic tags, valid relative paths).
   - Verify JS syntax (`node --check` where applicable) and browser DOM behavior.
2. **React / Vite / Tailwind / TypeScript (Months 2–3, 5):**
   - Run `npm install` (verify `package.json` dependencies are valid and pinned cleanly).
   - Run `npm run build` (`tsc && vite build` when TypeScript is used) and confirm exit code `0`.
3. **Node.js / Express / Mongoose / Redis / Testing (Months 3–5):**
   - Confirm `.env.example` exists and zero real secrets are present.
   - Run `node --check` or `npm test` / `node <entry>.js` and capture expected stdout/HTTP status codes.
4. **Docker / CI/CD (Month 5):**
   - Validate `Dockerfile` and `docker-compose.yml` syntax and workflow YAML structure.

### 3. Pass/Fail Rule
- **PASS:** All commands exit with code `0`, output matches `README.md` / `SOLUTIONS.md`, and zero placeholder secrets exist → Update tracker to `CODE VERIFIED`.
- **FAIL:** Fix code or `README.md` setup steps immediately and re-run verification before moving to the next lesson.

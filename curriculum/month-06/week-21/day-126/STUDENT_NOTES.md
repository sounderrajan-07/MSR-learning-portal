# Day 126: Sprint 1 Review, Postman Verification & Code Audit

**Schedule:** Month 6 • Week 21 • Day 126 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Conduct Capstone Sprint 1 review: export and run a full Postman collection covering Auth, RBAC, and Core CRUD, audit error handling, and verify zero secrets in Git.

## 2. Key Takeaways
- Save a Postman collection inside docs/postman/ so teammates can verify every endpoint.
- Audit all routes for missing protect, validation, or ownership checks.
- Verify zero .env secrets were ever committed to Git history.
- Ensure Sprint 1 merges cleanly to main before Sprint 2 UI work begins.

## 3. Hands-On Practice Programs
### Program 1: Sprint 1 Backend Verification Checklist
```javascript
const sprint1 = ['Health 200', 'Auth Register/Login', 'RBAC 403 Check', 'Zod 400 Check', 'CRUD 200/201/404'];
console.log('Sprint 1 Gates:', sprint1.length);
```
- **Expected Output:** `Sprint 1 Gates: 5`
- **Explanation:** Gate checklist before starting frontend Sprint 2.

### Program 2: Checking Git for Tracked .env
```bash
git ls-files | grep -E "^\.env$" || echo "Safe: .env is not tracked"
```
- **Expected Output:** `Safe: .env is not tracked`
- **Explanation:** Quick audit ensuring secrets are gitignored.

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Sprint 1 Review & Audit
- **Verification:** Postman collection-இல் Register -> Login -> Create -> List -> Update -> Delete -> 401/403/400 error cases அனைத்தும் pass ஆக வேண்டும்.
- **Code Audit:** `git status` / `git log` சரிபார்த்து `.env` அல்லது `console.log` noise இல்லாமல் சுத்தம் செய்யவும்.

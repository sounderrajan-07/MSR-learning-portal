# Day 126 Code Demos — Sprint 1 Review, Postman Verification & Code Audit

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

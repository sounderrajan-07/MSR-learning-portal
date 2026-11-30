# Trainer Notes — Day 59: Environment Variables (.env) & Nodemon Dev Workflow

**Schedule:** Month 3 • Week 10 • Day 59 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Keep secrets (DATABASE_URL, JWT_SECRET, API keys) out of source control using .env, dotenv, .env.example, and auto-restart servers in development with nodemon.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Never commit .env files containing real secrets or database URLs to Git.
- Provide a .env.example template documenting all required environment variable names.
- Load .env early at app startup using dotenv.config() or node --env-file=.env.
- Fail fast on startup if critical production variables like DATABASE_URL are missing.

## Live Demo Code
### Program 1: Centralized env.js Config Loader
```javascript
import dotenv from 'dotenv';
dotenv.config();
export const env = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
};
console.log(env);
```
- **Expected Output:** `{ port: 5000, nodeEnv: "development" }`
- **Explanation:** Centralizes process.env parsing and defaults in one config file.

### Program 2: Fail-Fast Required Env Guard
```javascript
function requireEnv(name) {
  if (!process.env[name]) throw new Error(`Missing env var: ${name}`);
  return process.env[name];
}
console.log(typeof requireEnv);
```
- **Expected Output:** `function`
- **Explanation:** Surfaces misconfigured deployments immediately on boot.

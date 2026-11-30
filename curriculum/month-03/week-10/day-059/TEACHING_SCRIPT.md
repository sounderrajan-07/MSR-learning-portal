# Teaching Script — Day 59: Environment Variables (.env) & Nodemon Dev Workflow

## Opening Hook (5 min)
"Today on Day 59, we master **Environment Variables (.env) & Nodemon Dev Workflow** — Keep secrets (DATABASE_URL, JWT_SECRET, API keys) out of source control using .env, dotenv, .env.example, and auto-restart servers in development with nodemon."

## Concept Walkthrough
- Never commit .env files containing real secrets or database URLs to Git.
- Provide a .env.example template documenting all required environment variable names.
- Load .env early at app startup using dotenv.config() or node --env-file=.env.
- Fail fast on startup if critical production variables like DATABASE_URL are missing.

## Live Coding Walkthrough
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

# Day 59: Environment Variables (.env) & Nodemon Dev Workflow

**Schedule:** Month 3 • Week 10 • Day 59 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Keep secrets (DATABASE_URL, JWT_SECRET, API keys) out of source control using .env, dotenv, .env.example, and auto-restart servers in development with nodemon.

## 2. Key Takeaways
- Never commit .env files containing real secrets or database URLs to Git.
- Provide a .env.example template documenting all required environment variable names.
- Load .env early at app startup using dotenv.config() or node --env-file=.env.
- Fail fast on startup if critical production variables like DATABASE_URL are missing.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Environment Variables (`.env`)
- **பாதுகாப்பு விதி:** Passwords, DB URLs, JWT secrets ஆகியவற்றை code-இல் hardcode செய்யக்கூடாது! `.env` file-இல் வைத்து `.gitignore`-இல் சேர்க்க வேண்டும்.
- **`.env.example`:** Team members-க்காக key பெயர்கள் மட்டும் (values இல்லாமல்) `.env.example`-இல் commit செய்யுங்கள்.

# Solutions — Day 59: Environment Variables (.env) & Nodemon Dev Workflow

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

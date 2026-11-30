# Trainer Notes — Day 71: Connecting React Frontend to Express Backend (Axios)

**Schedule:** Month 3 • Week 12 • Day 71 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Create a centralized Axios instance (baseURL, withCredentials, request/response interceptors), configure Vite dev proxy for /api, and connect React UI to live Express endpoints.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Use one shared Axios instance with baseURL: "/api/v1" and withCredentials: true.
- Configure Vite server.proxy for /api so dev and production share identical relative URLs.
- Attach Authorization: Bearer <token> automatically via Axios request interceptors.
- Extract clean server error messages in a response interceptor.

## Live Demo Code
### Program 1: Centralized Axios Client
```javascript
import axios from 'axios';
export const api = axios.create({ baseURL: '/api/v1', withCredentials: true });
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
```
- **Expected Output:** `Automatically attaches Bearer token to all outgoing API requests.`
- **Explanation:** Eliminates manual Authorization headers in every component.

### Program 2: Vite Proxy Configuration
```javascript
// vite.config.js
// server: { proxy: { '/api': { target: 'http://localhost:5000', changeOrigin: true } } }
```
- **Expected Output:** `Proxies /api calls in dev to Express on port 5000 without CORS issues.`
- **Explanation:** Matches Vercel production rewrite /api/(.*) -> server.

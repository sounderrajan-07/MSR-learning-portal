# Teaching Script — Day 71: Connecting React Frontend to Express Backend (Axios)

## Opening Hook (5 min)
"Today on Day 71, we master **Connecting React Frontend to Express Backend (Axios)** — Create a centralized Axios instance (baseURL, withCredentials, request/response interceptors), configure Vite dev proxy for /api, and connect React UI to live Express endpoints."

## Concept Walkthrough
- Use one shared Axios instance with baseURL: "/api/v1" and withCredentials: true.
- Configure Vite server.proxy for /api so dev and production share identical relative URLs.
- Attach Authorization: Bearer <token> automatically via Axios request interceptors.
- Extract clean server error messages in a response interceptor.

## Live Coding Walkthrough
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

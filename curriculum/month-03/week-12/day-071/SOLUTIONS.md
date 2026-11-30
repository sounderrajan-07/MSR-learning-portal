# Solutions — Day 71: Connecting React Frontend to Express Backend (Axios)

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

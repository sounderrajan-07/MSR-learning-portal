# Day 71: Connecting React Frontend to Express Backend (Axios)

**Schedule:** Month 3 • Week 12 • Day 71 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Create a centralized Axios instance (baseURL, withCredentials, request/response interceptors), configure Vite dev proxy for /api, and connect React UI to live Express endpoints.

## 2. Key Takeaways
- Use one shared Axios instance with baseURL: "/api/v1" and withCredentials: true.
- Configure Vite server.proxy for /api so dev and production share identical relative URLs.
- Attach Authorization: Bearer <token> automatically via Axios request interceptors.
- Extract clean server error messages in a response interceptor.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. React + Express Integration (Axios)
- **Axios Instance:** `axios.create({ baseURL: '/api/v1', withCredentials: true })` என ஒரே இடத்தில் configure செய்யுங்கள்.
- **Vite Dev Proxy:** `vite.config.js`-இல் `'/api': 'http://localhost:5000'` சேர்த்தால் local dev-இலும் production-இலும் ஒரே `/api/v1/...` relative URL வேலை செய்யும்!

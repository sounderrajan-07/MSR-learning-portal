# Solutions — Day 115: Docker Fundamentals: Containers, Images & Dockerfile

### Program 1: Production Node.js Dockerfile
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
EXPOSE 5000
CMD ["node", "server.js"]
```
- **Expected Output:** `Lean Alpine Node container image with cached dependencies.`
- **Explanation:** Follows Docker layer caching and --omit=dev best practices.

### Program 2: Essential .dockerignore
```text
node_modules
.env
.git
dist
```
- **Expected Output:** `Keeps build context small and prevents leaking .env secrets into images.`
- **Explanation:** Mandatory companion file for every Dockerfile.

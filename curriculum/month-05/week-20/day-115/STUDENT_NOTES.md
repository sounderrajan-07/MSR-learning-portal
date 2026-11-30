# Day 115: Docker Fundamentals: Containers, Images & Dockerfile

**Schedule:** Month 5 • Week 20 • Day 115 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Eliminate "works on my machine" issues with Docker: Images vs Containers, writing layered Dockerfiles, multi-stage builds, .dockerignore, and exposing ports.

## 2. Key Takeaways
- Copy package*.json and run npm ci BEFORE copying source code to maximize Docker layer caching.
- Always include a .dockerignore excluding node_modules, .env, .git, and dist.
- Use slim/alpine base images (node:20-alpine) and non-root USER in production.
- Never bake .env secrets into a Docker image; pass them at runtime.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Docker Fundamentals
- **Image vs Container:** Image = Class / Blueprint (Read-only template). Container = Running Instance of an Image!
- **Layer Caching:** `Dockerfile`-இல் முதலில் `package*.json` copy செய்து `npm ci` run செய்தால், code மாறும்போது `node_modules` மீண்டும் install ஆகாது (வேகம் கூடும்!).
- **`.dockerignore`:** `node_modules`, `.env`, `.git` ஆகியவற்றை image-க்குள் போகாமல் தடுக்கும்.

# Trainer Notes — Day 115: Docker Fundamentals: Containers, Images & Dockerfile

**Schedule:** Month 5 • Week 20 • Day 115 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Eliminate "works on my machine" issues with Docker: Images vs Containers, writing layered Dockerfiles, multi-stage builds, .dockerignore, and exposing ports.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Copy package*.json and run npm ci BEFORE copying source code to maximize Docker layer caching.
- Always include a .dockerignore excluding node_modules, .env, .git, and dist.
- Use slim/alpine base images (node:20-alpine) and non-root USER in production.
- Never bake .env secrets into a Docker image; pass them at runtime.

## Live Demo Code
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

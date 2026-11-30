# Quiz — Day 115: Docker Fundamentals: Containers, Images & Dockerfile

**Q1.** Why COPY package*.json and RUN npm ci BEFORE COPY . . in a Dockerfile?
   A) Caches installed dependencies unless package.json changes
   B) Required by Linux
   C) Smaller .env
   D) Faster CSS

**Q2.** Which file prevents node_modules and .env from entering the Docker build context?
   A) .gitignore
   B) .dockerignore
   C) package.json
   D) compose.yml

**Q3.** What is the difference between a Docker Image and a Container?
   A) Image is a read-only template; Container is a running instance
   B) Same thing
   C) Container is stored on GitHub
   D) Image runs SQL

**Q4.** Should .env secrets be COPY-ed into a production Docker image?
   A) Yes
   B) No, pass env vars at runtime
   C) Only JWT secret
   D) Only DB URL

**Q5.** Which base tag produces the smallest Node.js image?
   A) node:20
   B) node:20-alpine
   C) ubuntu:latest
   D) node:full

---
## Answer Key
- **Q1:** A (Caches installed dependencies unless package.json changes)
- **Q2:** B (.dockerignore)
- **Q3:** A (Image is a read-only template; Container is a running instance)
- **Q4:** B (No, pass env vars at runtime)
- **Q5:** B (node:20-alpine)

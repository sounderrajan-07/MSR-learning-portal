# Week 20 Assessment Quiz (Days 115–120)

**Q1. (Day 115)** Why COPY package*.json and RUN npm ci BEFORE COPY . . in a Dockerfile?
   A) Caches installed dependencies unless package.json changes
   B) Required by Linux
   C) Smaller .env
   D) Faster CSS

**Q2. (Day 115)** Which file prevents node_modules and .env from entering the Docker build context?
   A) .gitignore
   B) .dockerignore
   C) package.json
   D) compose.yml

**Q3. (Day 115)** What is the difference between a Docker Image and a Container?
   A) Image is a read-only template; Container is a running instance
   B) Same thing
   C) Container is stored on GitHub
   D) Image runs SQL

**Q4. (Day 116)** Why does localhost:5432 fail from inside an API container trying to reach a DB container?
   A) localhost refers to the API container itself; use the DB service name (e.g. db:5432)
   B) Postgres blocks Docker
   C) Port 5432 is HTTP
   D) Needs sudo

**Q5. (Day 116)** What preserves database records when a container is stopped and recreated?
   A) Named Docker volumes
   B) ENV variables
   C) EXPOSE
   D) CMD

**Q6. (Day 116)** Which command builds and starts all services in docker-compose.yml?
   A) docker run all
   B) docker compose up --build
   C) docker init
   D) npm compose

**Q7. (Day 117)** Where must GitHub Actions workflow YAML files live?
   A) .github/workflows/
   B) workflows/
   C) server/ci/
   D) .git/hooks/

**Q8. (Day 117)** Why use npm ci instead of npm install in CI?
   A) Strictly installs exact versions from package-lock.json and is faster/deterministic
   B) Skips dependencies
   C) Runs Docker
   D) Installs globally

**Q9. (Day 117)** Where should API keys used in CI be stored?
   A) Hardcoded in ci.yml
   B) GitHub Repository Secrets
   C) README.md
   D) client/src/

**Q10. (Day 118)** Which directory is writable in Vercel Serverless Functions?
   A) ./uploads
   B) /tmp
   C) /var/www
   D) /etc

**Q11. (Day 118)** Why do SPAs need a rewrite from /(.*) to /index.html?
   A) So refreshing nested routes like /student/dashboard does not 404
   B) To speed up images
   C) To hash passwords
   D) To run Redis

**Q12. (Day 118)** Where should production DATABASE_URL and JWT secrets be configured?
   A) Committed in .env
   B) In Vercel/Render Environment Variables dashboard
   C) In index.html
   D) In CSS

**Q13. (Day 119)** Why must GEMINI_API_KEY NEVER be stored in Vite client/.env as VITE_GEMINI_KEY?
   A) VITE_* variables are bundled into public browser JS where anyone can steal them
   B) Vite rejects strings
   C) Breaks CSS
   D) Slows React

**Q14. (Day 119)** How do you protect an AI endpoint from abuse and runaway billing?
   A) Auth middleware + rate limiting + prompt length cap
   B) No auth
   C) Infinite retries
   D) Client-side only

**Q15. (Day 119)** Why wrap AI JSON.parse() in try/catch?
   A) LLMs can occasionally return malformed JSON or markdown fences
   B) Required by CSS
   C) Faster DB
   D) Prevents CORS

**Q16. (Day 120)** Which layers protect an AI endpoint in P19?
   A) protect (JWT) + rateLimit + Zod prompt validation
   B) No middleware
   C) CORS * only
   D) CSS only

**Q17. (Day 120)** What verifies code quality automatically on every GitHub push?
   A) GitHub Actions CI workflow
   B) Manual email
   C) localStorage
   D) CSS

**Q18. (Day 120)** How do containers in docker-compose.yml communicate?
   A) Via service names on the Compose bridge network
   B) Via localhost only
   C) Via FTP
   D) Via browser cookies


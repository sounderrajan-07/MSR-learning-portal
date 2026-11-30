# Trainer Notes — Day 116: Multi-Container MERN Stack with docker-compose.yml

**Schedule:** Month 5 • Week 20 • Day 116 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Orchestrate Frontend, Backend API, Database (PostgreSQL/MongoDB), and Redis together in one command using Docker Compose services, networks, volumes, and healthchecks.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Inside Docker Compose, containers reach each other by service name (e.g. db:5432), not localhost.
- Persist database data across container restarts using named Docker volumes.
- Use depends_on with healthchecks so backend waits until DB is ready.
- Run docker compose up -d --build to start and docker compose down to stop.

## Live Demo Code
### Program 1: MERN + Postgres + Redis Compose Snippet
```yaml
services:
  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_PASSWORD: devpassword
    volumes:
      - pgdata:/var/lib/postgresql/data
  api:
    build: ./server
    ports:
      - "5000:5000"
    depends_on:
      - db
volumes:
  pgdata:
```
- **Expected Output:** `Boots PostgreSQL with persistent volume + Node API.`
- **Explanation:** Standard multi-service Compose topology.

### Program 2: Service-Name Connection String
```text
DATABASE_URL=postgresql://postgres:devpassword@db:5432/postgres
REDIS_URL=redis://redis:6379
```
- **Expected Output:** `Connects API container to db and redis containers via Compose DNS.`
- **Explanation:** Replaces localhost with Compose service names.

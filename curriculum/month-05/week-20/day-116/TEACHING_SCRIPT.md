# Teaching Script — Day 116: Multi-Container MERN Stack with docker-compose.yml

## Opening Hook (5 min)
"Today on Day 116, we master **Multi-Container MERN Stack with docker-compose.yml** — Orchestrate Frontend, Backend API, Database (PostgreSQL/MongoDB), and Redis together in one command using Docker Compose services, networks, volumes, and healthchecks."

## Concept Walkthrough
- Inside Docker Compose, containers reach each other by service name (e.g. db:5432), not localhost.
- Persist database data across container restarts using named Docker volumes.
- Use depends_on with healthchecks so backend waits until DB is ready.
- Run docker compose up -d --build to start and docker compose down to stop.

## Live Coding Walkthrough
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

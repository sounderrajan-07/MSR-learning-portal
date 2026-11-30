# Day 116: Multi-Container MERN Stack with docker-compose.yml

**Schedule:** Month 5 • Week 20 • Day 116 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Orchestrate Frontend, Backend API, Database (PostgreSQL/MongoDB), and Redis together in one command using Docker Compose services, networks, volumes, and healthchecks.

## 2. Key Takeaways
- Inside Docker Compose, containers reach each other by service name (e.g. db:5432), not localhost.
- Persist database data across container restarts using named Docker volumes.
- Use depends_on with healthchecks so backend waits until DB is ready.
- Run docker compose up -d --build to start and docker compose down to stop.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Docker Compose Multi-Container Stack
- **`docker compose up --build`:** Client, Server, Database, Redis அனைத்தையும் ஒரே கட்டளையில் இணைத்து இயக்கும்!
- **Service DNS:** Compose network-க்குள் `localhost`-க்குப் பதிலாக service பெயரையே (எ.கா. `postgres:5432` அல்லது `redis:6379`) hostname-ஆகப் பயன்படுத்த வேண்டும்!
- **Volumes:** Container அழிந்தாலும் DB data அழியாமல் இருக்க named `volumes` அவசியம்.

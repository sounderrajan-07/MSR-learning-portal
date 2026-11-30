# Solutions — Day 116: Multi-Container MERN Stack with docker-compose.yml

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

# Quiz — Day 116: Multi-Container MERN Stack with docker-compose.yml

**Q1.** Why does localhost:5432 fail from inside an API container trying to reach a DB container?
   A) localhost refers to the API container itself; use the DB service name (e.g. db:5432)
   B) Postgres blocks Docker
   C) Port 5432 is HTTP
   D) Needs sudo

**Q2.** What preserves database records when a container is stopped and recreated?
   A) Named Docker volumes
   B) ENV variables
   C) EXPOSE
   D) CMD

**Q3.** Which command builds and starts all services in docker-compose.yml?
   A) docker run all
   B) docker compose up --build
   C) docker init
   D) npm compose

**Q4.** What does depends_on configure?
   A) Startup dependency order between services
   B) CSS styles
   C) Git branches
   D) JWT expiry

**Q5.** Which command stops and removes Compose containers without deleting named volumes?
   A) docker compose down
   B) docker compose down -v
   C) docker rm -f
   D) docker prune -a

---
## Answer Key
- **Q1:** A (localhost refers to the API container itself; use the DB service name (e.g. db:5432))
- **Q2:** A (Named Docker volumes)
- **Q3:** B (docker compose up --build)
- **Q4:** A (Startup dependency order between services)
- **Q5:** A (docker compose down)

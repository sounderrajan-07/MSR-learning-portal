# Quiz — Day 67: MVC Architecture: Separating Routes, Controllers & Services

**Q1.** Which layer should contain pure business logic like pricing or XP calculation?
   A) Routes
   B) Services
   C) Public HTML
   D) CORS middleware

**Q2.** What is the main responsibility of a Controller?
   A) Direct SQL string building
   B) Reading req data, calling services, sending res
   C) Styling React
   D) Running cron

**Q3.** Why keep req and res out of Service functions?
   A) Makes services reusable across HTTP, cron jobs, and unit tests
   B) Express forbids it
   C) Faster JSON
   D) Avoids npm

**Q4.** What belongs in a Routes file?
   A) HTTP verb + path + middleware + controller binding
   B) Database connection
   C) React JSX
   D) HTML templates

**Q5.** What does MVC stand for?
   A) Model-View-Controller
   B) Module-Variable-Class
   C) Main-View-Config
   D) Model-Vite-Client

---
## Answer Key
- **Q1:** B (Services)
- **Q2:** B (Reading req data, calling services, sending res)
- **Q3:** A (Makes services reusable across HTTP, cron jobs, and unit tests)
- **Q4:** A (HTTP verb + path + middleware + controller binding)
- **Q5:** A (Model-View-Controller)

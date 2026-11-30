```mermaid
flowchart LR
  Browser[React + Vite] -->|"/api/v1/*"| API[Express Serverless]
  API --> DB[(Neon PostgreSQL)]
```

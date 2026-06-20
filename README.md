# AI Cyber Threat Intelligence Platform

This repository contains the source code for the AI Cyber Threat Intelligence Platform, a production-grade cyber-threat analytics dashboard and alert monitoring system.

## Technology Stack
- **Frontend:** React 19, Vite, TypeScript, Tailwind CSS, React Router DOM, Axios
- **Backend:** Express, TypeScript, Prisma ORM, JWT authentication, bcrypt, Winston Logger, express-validator
- **Infrastructure:** PostgreSQL 16, Redis 7, RabbitMQ, Docker & Docker Compose

## Quick Start
To build and start the entire ecosystem, ensure Docker is installed and running, then execute:

```bash
docker compose up --build
```

The services will be available at:
- **Frontend Dashboard:** [http://localhost:3000](http://localhost:3000)
- **Backend API:** [http://localhost:5000](http://localhost:5000)
- **RabbitMQ Admin Panel:** [http://localhost:15672](http://localhost:15672) (Credentials: `guest`/`guest`)
- **PostgreSQL Database:** Port `5432`
- **Redis Cache:** Port `6379`

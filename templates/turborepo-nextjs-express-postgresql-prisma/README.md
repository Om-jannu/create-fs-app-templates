# {{PROJECT_NAME}}

Full-stack monorepo — Next.js · Express · PostgreSQL · Prisma · Turborepo.

## Stack

| Layer     | Technology                              |
|-----------|-----------------------------------------|
| Monorepo  | Turborepo                               |
| Frontend  | Next.js 16 (App Router) + Tailwind CSS  |
| Backend   | Express 4 + Zod validation              |
| ORM       | Prisma 5                                |
| Database  | PostgreSQL 16                           |
| Language  | TypeScript (strict)                     |

## Getting Started

### Prerequisites
- Node.js 20+
- Docker & Docker Compose

### 1. Install dependencies
```bash
npm install
```

### 2. Start PostgreSQL
```bash
docker-compose up -d postgres
```

### 3. Configure environment
```bash
cp apps/backend/.env.example apps/backend/.env
cp apps/frontend/.env.local.example apps/frontend/.env.local
```

### 4. Run migrations
```bash
cd apps/backend
npm run prisma:migrate   # creates tables
npm run prisma:generate  # generates Prisma Client
cd ../..
```

### 5. Start dev servers
```bash
npm run dev
```

| Service  | URL                       |
|----------|---------------------------|
| Frontend | http://localhost:3000     |
| Backend  | http://localhost:3001     |
| Health   | http://localhost:3001/health |

## Project Structure

```
.
├── apps/
│   ├── frontend/          # Next.js App Router
│   │   └── src/
│   │       ├── app/
│   │       └── components/
│   └── backend/           # Express REST API
│       ├── src/
│       │   ├── lib/       # Prisma singleton
│       │   ├── routes/    # Users CRUD
│       │   └── middleware/
│       └── prisma/
│           └── schema.prisma
├── docker-compose.yml
├── turbo.json
└── package.json
```

## Available Scripts

| Command           | Description                  |
|-------------------|------------------------------|
| `npm run dev`     | Start all apps in watch mode |
| `npm run build`   | Build all apps               |
| `npm run lint`    | Lint all apps                |
| `npm run format`  | Format with Prettier         |

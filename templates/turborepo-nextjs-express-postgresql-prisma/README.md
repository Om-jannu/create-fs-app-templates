# {{PROJECT_NAME}}

Full-stack monorepo with Next.js, Express, PostgreSQL, and Prisma.

## Tech Stack

- **Monorepo**: Turborepo
- **Frontend**: Next.js 15 (App Router) + Tailwind CSS
- **Backend**: Express.js + Prisma ORM
- **Database**: PostgreSQL
- **Language**: TypeScript

## Getting Started

### Prerequisites

- Node.js 18+
- Docker & Docker Compose

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start PostgreSQL:
```bash
docker-compose up -d postgres
```

3. Run database migrations:
```bash
cd apps/backend
npm run prisma:migrate
```

4. Start development servers:
```bash
npm run dev
```

Your apps will be running at:
- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:3001

## Project Structure

```
.
├── apps/
│   ├── frontend/     # Next.js 15 App Router
│   └── backend/      # Express + Prisma
├── packages/
│   ├── shared/
│   ├── typescript-config/
│   └── eslint-config/
├── docker-compose.yml
├── turbo.json
└── package.json
```

# {{PROJECT_NAME}}

Full-stack MERN monorepo with React (Vite), Express, MongoDB, and Mongoose.

## Tech Stack

- **Monorepo**: Turborepo
- **Frontend**: React 18 + Vite + Tailwind CSS
- **Backend**: Express.js + Mongoose ODM
- **Database**: MongoDB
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

2. Start MongoDB:
```bash
docker-compose up -d mongodb
```

3. Configure environment:
```bash
cp apps/backend/.env.example apps/backend/.env
```

4. Start development servers:
```bash
npm run dev
```

Your apps will be running at:
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3001

## Project Structure

```
.
├── apps/
│   ├── frontend/     # React + Vite
│   └── backend/      # Express + Mongoose
├── packages/
│   ├── shared/       # Shared types & utilities
│   ├── typescript-config/
│   └── eslint-config/
├── docker-compose.yml
├── turbo.json
└── package.json
```

## Available Scripts

- `npm run dev` — Start all apps in development mode
- `npm run build` — Build all apps
- `npm run lint` — Lint all code
- `npm run format` — Format all code

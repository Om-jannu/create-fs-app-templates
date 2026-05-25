# {{PROJECT_NAME}}

Full-stack monorepo — React (Vite) · Express · MongoDB · Mongoose · Turborepo.

## Stack

| Layer     | Technology                              |
|-----------|-----------------------------------------|
| Monorepo  | Turborepo                               |
| Frontend  | React 19 + Vite + Tailwind CSS v4       |
| Backend   | Express 4 + Zod validation              |
| ODM       | Mongoose 8                              |
| Database  | MongoDB 7                               |
| Language  | TypeScript (strict)                     |

## Getting Started

### Prerequisites
- Node.js 20+
- Docker & Docker Compose

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment ⚠️ (do this before starting)
```bash
cp apps/backend/.env.example apps/backend/.env
cp apps/frontend/.env.example apps/frontend/.env
```

### 3. Start MongoDB
```bash
docker-compose up -d mongo
```

### 4. Start dev servers
```bash
npm run dev
```

| Service  | URL                          |
|----------|------------------------------|
| Frontend | http://localhost:3000        |
| Backend  | http://localhost:3001        |
| Health   | http://localhost:3001/health |

## Project Structure

```
.
├── apps/
│   ├── frontend/          # React + Vite SPA
│   │   └── src/
│   │       ├── App.tsx
│   │       └── components/
│   └── backend/           # Express REST API
│       └── src/
│           ├── models/    # Mongoose schemas
│           ├── routes/    # Users CRUD
│           ├── lib/       # DB connection
│           └── middleware/
├── docker-compose.yml
├── turbo.json
└── package.json
```

## API Endpoints

| Method | Path        | Description       |
|--------|-------------|-------------------|
| GET    | /health     | Health check      |
| GET    | /users      | List all users    |
| GET    | /users/:id  | Get user by id    |
| POST   | /users      | Create user       |
| PATCH  | /users/:id  | Update user       |
| DELETE | /users/:id  | Delete user       |

## Available Scripts

| Command           | Description                  |
|-------------------|------------------------------|
| `npm run dev`     | Start all apps in watch mode |
| `npm run build`   | Build all apps               |
| `npm run lint`    | Lint all apps                |
| `npm run format`  | Format with Prettier         |

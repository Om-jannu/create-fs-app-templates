import 'express-async-errors';
import 'dotenv/config';
import { app } from './app';

const PORT = Number(process.env.PORT) || 3001;

app.listen(PORT, () => {
  console.log(`🚀  Server listening on http://localhost:${PORT}`);

  if (!process.env.DATABASE_URL) {
    console.error('\n❌  DATABASE_URL is not set. Run the setup steps:\n');
    console.error('    1. cp apps/backend/.env.example apps/backend/.env');
    console.error('    2. docker-compose up -d postgres');
    console.error('    3. cd apps/backend && npm run prisma:migrate');
    console.error('    4. Restart: npm run dev\n');
  }
});

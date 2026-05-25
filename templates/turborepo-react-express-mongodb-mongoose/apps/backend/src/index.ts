import 'express-async-errors';
import 'dotenv/config';
import { app } from './app';
import { connectDB } from './lib/db';

const PORT = Number(process.env.PORT) || 3001;

// Start HTTP server immediately so Turborepo keeps the process alive
app.listen(PORT, () => {
  console.log(`🚀  Server listening on http://localhost:${PORT}`);
});

// Connect to MongoDB — non-blocking so the server is always up
connectDB().catch((err: Error) => {
  if (!process.env.MONGODB_URI) {
    console.error('\n❌  MONGODB_URI is not set. Run the setup steps:\n');
    console.error('    1. cp apps/backend/.env.example apps/backend/.env');
    console.error('    2. docker-compose up -d mongo');
    console.error('    3. Restart: npm run dev\n');
  } else {
    console.error('\n❌  MongoDB connection failed:', err.message);
    console.error('    Make sure MongoDB is running: docker-compose up -d mongo\n');
  }
});

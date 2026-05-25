import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // CORS
  app.enableCors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  });

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  // Swagger API docs
  const config = new DocumentBuilder()
    .setTitle('{{PROJECT_NAME}} API')
    .setDescription('REST API documentation for {{PROJECT_NAME}}')
    .setVersion('1.0')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  const port = process.env.PORT ?? 3001;
  await app.listen(port);

  console.log(`\n🚀  Application running on: http://localhost:${port}`);
  console.log(`📖  Swagger docs at:        http://localhost:${port}/api\n`);

  if (!process.env.DATABASE_URL) {
    console.error('❌  DATABASE_URL is not set. Run the setup steps:\n');
    console.error('    1. cp apps/backend/.env.example apps/backend/.env');
    console.error('    2. docker-compose up -d postgres');
    console.error('    3. cd apps/backend && npm run prisma:migrate');
    console.error('    4. Restart: npm run dev\n');
  }
}
bootstrap();

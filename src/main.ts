import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule, ObserveInstrument } from './app.module.js';
import { prisma } from './lib/prisma.js';

async function bootstrap() {
  await prisma.$connect(); // fail fast if the DB is down
  // Explicitly use the Express adapter (@nestjs/platform-express).
  // This is also Nest's default, but naming it makes the choice visible
  // and gives us the Express-typed app instance.
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    instrument: ObserveInstrument,
    abortOnError: false,
    bodyParser: false, // required by Better Auth
  });
  app.enableShutdownHooks(); // SIGINT/SIGTERM now trigger the hooks
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();

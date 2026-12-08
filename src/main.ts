import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule, ObserveInstrument } from './app.module.js';

async function bootstrap() {
  // Explicitly use the Express adapter (@nestjs/platform-express).
  // This is also Nest's default, but naming it makes the choice visible
  // and gives us the Express-typed app instance.
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    instrument: ObserveInstrument,
    abortOnError: false,
  });
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();

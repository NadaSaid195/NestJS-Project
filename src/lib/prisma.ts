import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaService } from '../prisma/prisma.service.js';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error('DATABASE_URL is not set');

/** The ONE Prisma client for the whole app: used by Nest and by Better Auth. */
export const prisma = new PrismaService({
  adapter: new PrismaPg({ connectionString }),
});

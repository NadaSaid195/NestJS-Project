import { PrismaClient } from '../generated/prisma/client.js';

/** Injection token and type for the shared Prisma client (see src/lib/prisma.ts). */
export class PrismaService extends PrismaClient {}

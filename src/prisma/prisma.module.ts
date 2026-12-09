import { Logger, Module, type OnApplicationShutdown } from '@nestjs/common';
import { PrismaService } from './prisma.service.js';
import { prisma } from '../lib/prisma.js';

@Module({
  providers: [{ provide: PrismaService, useValue: prisma }],
  exports: [PrismaService], // without this, other modules cannot inject it
})
export class PrismaModule implements OnApplicationShutdown {
  async onApplicationShutdown(signal?: string) {
    await prisma.$disconnect();
    new Logger('Prisma').log(`Disconnected (${signal ?? 'close'})`);
  }
}
import { Module } from '@nestjs/common';
import { PrismaService } from './prisma.service.js';

@Module({
  providers: [PrismaService],
  exports: [PrismaService], // without this, other modules cannot inject it
})
export class PrismaModule {}

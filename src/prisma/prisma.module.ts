import { Module } from '@nestjs/common';
import { PrismaService } from './prisma.service.js';

// PrismaModule ถูกสร้างขึ้นเพื่อให้ PrismaService สามารถถูก inject เข้าไปใน service อื่น ๆ ได้
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
import 'reflect-metadata';
import { StandardSchemaValidationPipe, VersioningType } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { z } from 'zod';

async function bootstrap() {
  // zod แจ้งเตือนภาษาไทย
  z.config(z.locales.th());

  const app = await NestFactory.create(AppModule);

  // เปิดระบบตรวจสอบความถูกต้องของข้อมูลขาเข้าทุก API อัตโนมัติ รองรับ zod
  app.useGlobalPipes(new StandardSchemaValidationPipe()); 
  app.enableVersioning({
    type: VersioningType.URI,
  });
  await app.listen(3000);
}
bootstrap();

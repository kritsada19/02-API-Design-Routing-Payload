import 'dotenv/config';
import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '../generated/prisma/client.js';
 
// PrismaService เป็น service ที่ใช้เชื่อมต่อกับฐานข้อมูลผ่าน Prisma ORM โดยใช้ MariaDB adapter
@Injectable()
export class PrismaService extends PrismaClient
  implements OnModuleInit, OnModuleDestroy {
  constructor() {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error('ต้องกำหนด DATABASE_URL');
    super({ adapter: new PrismaMariaDb(url) });
  }
 
  // เมื่อโมดูลถูกเริ่มต้น ให้เชื่อมต่อกับฐานข้อมูล
  async onModuleInit() {
    await this.$connect();
  }
 
  // เมื่อโมดูลถูกทำลาย ให้ตัดการเชื่อมต่อกับฐานข้อมูล
  async onModuleDestroy() {
    await this.$disconnect();
  }
}
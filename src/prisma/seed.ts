
import 'dotenv/config';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { Prisma, PrismaClient } from '../generated/prisma/client.js';
import { books } from '../books/books.data.js';
import { equipments } from '../equipments/equipments.data.js';

const url = process.env.DATABASE_URL;
if (!url) throw new Error('ต้องกำหนด DATABASE_URL');

const prisma = new PrismaClient({
  adapter: new PrismaMariaDb(url),
});

try {
  // Seed Books
  await prisma.$transaction(
    books.map((book) =>
      prisma.book.upsert({
        where: { id: book.id },
        create: book,
        update: {},
      }),
    ),
  );

  console.log('ข้อมูลตั้งต้น Books พร้อมแล้ว', books.length, 'รายการ');

  // Seed Equipments
  for (const equipment of equipments) {
    await prisma.equipment.upsert({
      where: { id: equipment.id },
      update: {
        name: equipment.name,
        assetCode: equipment.assetCode,
        category: equipment.category,
        pricePerDay: new Prisma.Decimal(equipment.pricePerDay),
        stock: equipment.stock,
      },
      create: {
        id: equipment.id,
        name: equipment.name,
        assetCode: equipment.assetCode,
        category: equipment.category,
        pricePerDay: new Prisma.Decimal(equipment.pricePerDay),
        stock: equipment.stock,
      },
    });
  }

  console.log(
    'ข้อมูลตั้งต้น Equipments พร้อมแล้ว',
    equipments.length,
    'รายการ',
  );
} finally {
  await prisma.$disconnect();
}

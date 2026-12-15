import { z } from 'zod';

// Schema ตั้งต้นสำหรับ Equipment
const BaseEquipmentSchema = z
  .object({
    name: z
      .string({ error: 'ต้องระบุชื่ออุปกรณ์' })
      .trim()
      .min(1, 'ต้องระบุชื่ออุปกรณ์')
      .max(120, 'ชื่ออุปกรณ์ต้องไม่เกิน 120 ตัวอักษร'),

    assetCode: z
      .string({ error: 'ต้องระบุรหัสทรัพย์สิน' })
      .trim()
      .min(1, 'ต้องระบุรหัสทรัพย์สิน')
      .max(20, 'รหัสทรัพย์สินต้องไม่เกิน 20 ตัวอักษร'),

    category: z
      .string({ error: 'ประเภทอุปกรณ์ต้องเป็นข้อความ' })
      .trim()
      .max(30, 'ประเภทอุปกรณ์ต้องไม่เกิน 30 ตัวอักษร'),

    pricePerDay: z
      .number({ error: 'ราคาเช่าต่อวันต้องเป็นตัวเลข' })
      .min(0, 'ราคาเช่าต่อวันต้องไม่ติดลบ')
      .multipleOf(0.01, 'ราคาเช่าต่อวันต้องมีทศนิยมไม่เกิน 2 ตำแหน่ง')
      .transform((value) => value.toFixed(2)),

    stock: z
      .number({ error: 'stock ต้องเป็นจำนวนเต็ม' })
      .int('stock ต้องเป็นจำนวนเต็ม')
      .min(0, 'stock ต้องไม่ติดลบ'),
  })
  .strict();

// Schema สำหรับการสร้างอุปกรณ์ใหม่
export const createEquipmentSchema = BaseEquipmentSchema;

// Schema สำหรับการแก้ไขอุปกรณ์ (อนุญาตให้แก้ไขบางเขตข้อมูลได้)
export const updateEquipmentSchema = BaseEquipmentSchema.partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  });

// Schema สำหรับการรายการอุปกรณ์
export const listEquipmentsQuerySchema = z.object({
  category: z
    .string({ error: 'category ต้องเป็นข้อความ' })
    .trim()
    .max(30, 'category ต้องไม่เกิน 30 ตัวอักษร')
    .optional(),

  page: z.coerce
    .number({ error: 'page ต้องเป็นจำนวนเต็ม' })
    .int('page ต้องเป็นจำนวนเต็ม')
    .min(1, 'page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .default(1),

  limit: z.coerce
    .number({ error: 'limit ต้องเป็นจำนวนเต็ม' })
    .int('limit ต้องเป็นจำนวนเต็ม')
    .min(1, 'limit ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .max(50, 'limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50')
    .default(10),
});

// Schema สำหรับการค้นหาอุปกรณ์
export const searchEquipmentsSchema = z.object({
  q: z
    .string({ error: 'ต้องระบุคำค้น q ใน Query String' })
    .trim()
    .min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

// Dto คือ TypeScript type ที่ถูก infer จาก schema ของ Zod
export type QueryEquipmentsDto = z.infer<typeof listEquipmentsQuerySchema>;
export type CreateEquipmentDto = z.infer<typeof createEquipmentSchema>;
export type UpdateEquipmentDto = z.infer<typeof updateEquipmentSchema>;
export type ListEquipmentsQuery = z.infer<typeof listEquipmentsQuerySchema>;
export type SearchEquipmentsQuery = z.infer<typeof searchEquipmentsSchema>;

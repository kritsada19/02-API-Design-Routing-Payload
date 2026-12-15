import { z } from 'zod';

<<<<<<< HEAD
// Schema ตั้งต้นสำหรับ Equipment
=======
export const EquipmentCategorySchema = z.enum([
  'camera',
  'laptop',
  'sensor',
  'projector',
]);

export const EquipmentStatusSchema = z.enum([
  'available',
  'borrowed',
  'repair',
]);

>>>>>>> ea2583c32632727c56cbe29e7656ee416b85c7e1
const BaseEquipmentSchema = z
  .object({
    name: z
      .string({ error: 'ต้องระบุชื่ออุปกรณ์' })
      .trim()
      .min(1, 'ต้องระบุชื่ออุปกรณ์')
      .max(120, 'ชื่ออุปกรณ์ต้องไม่เกิน 120 ตัวอักษร'),
<<<<<<< HEAD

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
=======
    category: EquipmentCategorySchema,
    status: EquipmentStatusSchema,
    pricePerDay: z
      .number({ error: 'ราคาเช่าต่อวันต้องเป็นตัวเลข' })
      .int('ราคาเช่าต่อวันต้องเป็นจำนวนเต็ม')
      .min(0, 'ราคาเช่าต่อวันต้องไม่ติดลบ')
      .max(5000, 'ราคาเช่าต่อวันต้องไม่เกิน 5,000'),
    year: z
      .number({ error: 'ปีต้องเป็นตัวเลข' })
      .int('ปีต้องเป็นจำนวนเต็ม')
      .min(2550, 'ปีต้องอยู่ระหว่าง 2550 ถึง 2569')
      .max(2569, 'ปีต้องอยู่ระหว่าง 2550 ถึง 2569'),
  })
  .strict();

export const createEquipmentSchema = BaseEquipmentSchema.refine(
  (data) => !(data.status === 'repair' && data.pricePerDay !== 0),
  {
    message: 'หากสถานะเป็น repair ค่า pricePerDay ต้องเป็น 0 เท่านั้น',
    path: ['pricePerDay'],
  },
);

>>>>>>> ea2583c32632727c56cbe29e7656ee416b85c7e1
export const updateEquipmentSchema = BaseEquipmentSchema.partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
<<<<<<< HEAD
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
=======
  })
  .refine(
    (data) => {
      if (data.status === 'repair' && data.pricePerDay !== undefined) {
        return data.pricePerDay === 0;
      }
      return true;
    },
    {
      message: 'หากสถานะเป็น repair ค่า pricePerDay ต้องเป็น 0 เท่านั้น',
      path: ['pricePerDay'],
    },
  );

export const listEquipmentsQuerySchema = z.object({
  category: EquipmentCategorySchema.optional(),
  page: z.coerce
    .number()
    .int('page ต้องเป็นจำนวนเต็ม')
    .min(1, 'page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .default(1),
  limit: z.coerce
    .number()
>>>>>>> ea2583c32632727c56cbe29e7656ee416b85c7e1
    .int('limit ต้องเป็นจำนวนเต็ม')
    .min(1, 'limit ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .max(50, 'limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50')
    .default(10),
});

<<<<<<< HEAD
// Schema สำหรับการค้นหาอุปกรณ์
=======
>>>>>>> ea2583c32632727c56cbe29e7656ee416b85c7e1
export const searchEquipmentsSchema = z.object({
  q: z
    .string({ error: 'ต้องระบุคำค้น q ใน Query String' })
    .trim()
    .min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

<<<<<<< HEAD
// Dto คือ TypeScript type ที่ถูก infer จาก schema ของ Zod
export type QueryEquipmentsDto = z.infer<typeof listEquipmentsQuerySchema>;
export type CreateEquipmentDto = z.infer<typeof createEquipmentSchema>;
export type UpdateEquipmentDto = z.infer<typeof updateEquipmentSchema>;
export type ListEquipmentsQuery = z.infer<typeof listEquipmentsQuerySchema>;
export type SearchEquipmentsQuery = z.infer<typeof searchEquipmentsSchema>;
=======
export type CreateEquipmentDto = z.infer<typeof createEquipmentSchema>;
export type UpdateEquipmentDto = z.infer<typeof updateEquipmentSchema>;
export type ListEquipmentsQuery = z.infer<typeof listEquipmentsQuerySchema>;
export type SearchEquipmentsQuery = z.infer<typeof searchEquipmentsSchema>;
>>>>>>> ea2583c32632727c56cbe29e7656ee416b85c7e1

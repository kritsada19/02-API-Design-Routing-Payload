import { z } from 'zod';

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

const BaseEquipmentSchema = z
  .object({
    name: z
      .string({ error: 'ต้องระบุชื่ออุปกรณ์' })
      .trim()
      .min(1, 'ต้องระบุชื่ออุปกรณ์')
      .max(120, 'ชื่ออุปกรณ์ต้องไม่เกิน 120 ตัวอักษร'),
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

export const updateEquipmentSchema = BaseEquipmentSchema.partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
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
    .int('limit ต้องเป็นจำนวนเต็ม')
    .min(1, 'limit ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .max(50, 'limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50')
    .default(10),
});

export const searchEquipmentsSchema = z.object({
  q: z
    .string({ error: 'ต้องระบุคำค้น q ใน Query String' })
    .trim()
    .min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

export type CreateEquipmentDto = z.infer<typeof createEquipmentSchema>;
export type UpdateEquipmentDto = z.infer<typeof updateEquipmentSchema>;
export type ListEquipmentsQuery = z.infer<typeof listEquipmentsQuerySchema>;
export type SearchEquipmentsQuery = z.infer<typeof searchEquipmentsSchema>;
import { z } from 'zod';

// ปรับค่าหมวดหมู่อาหารให้ตรงกับใบงานที่ 2 (ต้องมี 'drink' และ 'dessert' ตามกฎข้ามเขตข้อมูล)
export const MenuCategorySchema = z.enum([
  'noodle',
  'rice',
  'drink',
  'dessert',
]);

const BaseMenuSchema = z
  .object({
    name: z
      .string({ error: 'ต้องระบุชื่อรายการอาหาร' })
      .trim()
      .min(1, 'ต้องระบุชื่อรายการอาหาร')
      .max(120, 'ชื่อรายการอาหารต้องไม่เกิน 120 ตัวอักษร'),
    shop: z
      .string({ error: 'ต้องระบุชื่อร้าน' })
      .trim()
      .min(1, 'ต้องระบุชื่อร้าน')
      .max(60, 'ชื่อร้านต้องไม่เกิน 60 ตัวอักษร'),
    category: MenuCategorySchema,
    price: z
      .number({ error: 'ราคาต้องเป็นตัวเลข' })
      .int('ราคาต้องเป็นจำนวนเต็ม')
      .min(10, 'ราคาต้องไม่ต่ำกว่า 10')
      .max(500, 'ราคาต้องไม่เกิน 500'),
    spicyLevel: z
      .number({ error: 'ระดับความเผ็ดต้องเป็นตัวเลข' })
      .int('ระดับความเผ็ดต้องเป็นจำนวนเต็ม')
      .min(0, 'ระดับความเผ็ดต้องอยู่ระหว่าง 0 ถึง 5')
      .max(5, 'ระดับความเผ็ดต้องอยู่ระหว่าง 0 ถึง 5'),
  })
  .strict();

export const createMenuSchema = BaseMenuSchema.refine(
  (data) => {
    const isDrinkOrDessert =
      data.category === 'drink' || data.category === 'dessert';
    return !(isDrinkOrDessert && data.spicyLevel !== 0);
  },
  {
    message:
      "หาก category เป็น 'drink' หรือ 'dessert' ค่า spicyLevel ต้องเป็น 0 เท่านั้น",
    path: ['spicyLevel'],
  },
);

export const updateMenuSchema = BaseMenuSchema.partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  })
  .refine(
    (data) => {
      const isDrinkOrDessert =
        data.category === 'drink' || data.category === 'dessert';
      if (isDrinkOrDessert && data.spicyLevel !== undefined) {
        return data.spicyLevel === 0;
      }
      return true;
    },
    {
      message:
        "หาก category เป็น 'drink' หรือ 'dessert' ค่า spicyLevel ต้องเป็น 0 เท่านั้น",
      path: ['spicyLevel'],
    },
  );

export const listMenusQuerySchema = z
  .object({
    category: MenuCategorySchema.optional(),
    maxPrice: z.coerce
      .number({ error: 'maxPrice ต้องเป็นตัวเลข' })
      .int('maxPrice ต้องเป็นจำนวนเต็ม')
      .min(0, 'maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป')
      .optional(),
    page: z.coerce
      .number({ error: 'page ต้องเป็นตัวเลข' })
      .int('page ต้องเป็นจำนวนเต็ม')
      .min(1, 'page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
      .default(1),
    limit: z.coerce
      .number({ error: 'limit ต้องเป็นตัวเลข' })
      .int('limit ต้องเป็นจำนวนเต็ม')
      .min(1, 'limit ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
      .max(50, 'limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50')
      .default(10),
  })
  .strict();

export const searchMenusSchema = z
  .object({
    q: z
      .string({ error: 'ต้องระบุคำค้น q ใน Query String' })
      .trim()
      .min(1, 'ต้องระบุคำค้น q ใน Query String'),
  })
  .strict();

export type CreateMenuDto = z.infer<typeof createMenuSchema>;
export type UpdateMenuDto = z.infer<typeof updateMenuSchema>;
export type ListMenusQuery = z.infer<typeof listMenusQuerySchema>;
export type SearchMenusQuery = z.infer<typeof searchMenusSchema>;
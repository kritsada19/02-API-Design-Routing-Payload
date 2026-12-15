import { z } from 'zod';

<<<<<<< HEAD
=======
// กำหนดค่าห้องประชุมที่สามารถจองได้
>>>>>>> ea2583c32632727c56cbe29e7656ee416b85c7e1
export const BookingRoomSchema = z.enum(['R301', 'R302', 'R401', 'R402']);

// ฟังก์ชันตรวจสอบว่าค่าวันที่เป็นวันที่ที่ถูกต้องตามปฏิทินหรือไม่
const isValidCalendarDate = (dateStr: string): boolean => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
  if (!match) return false;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  const utcDate = new Date(Date.UTC(year, month - 1, day));
  return (
    utcDate.getUTCFullYear() === year &&
    utcDate.getUTCMonth() === month - 1 &&
    utcDate.getUTCDate() === day
  );
};

// Schema สำหรับวันที่จอง
const BookingDateSchema = z
  .string({ error: 'ต้องระบุวันที่จอง (date)' })
  .trim()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'รูปแบบวันที่ต้องเป็น YYYY-MM-DD')
  .refine(isValidCalendarDate, 'วันที่ระบุไม่มีอยู่จริงตามปฏิทิน');

// Schema สำหรับข้อมูลหลักของการจอง
const BaseBookingSchema = z
  .object({
    room: BookingRoomSchema,
    bookedBy: z
      .string({ error: 'ต้องระบุผู้จองห้องประชุม' })
      .trim()
      .min(1, 'ต้องระบุผู้จองห้องประชุม')
      .max(80, 'ชื่อผู้จองต้องไม่เกิน 80 ตัวอักษร'),
    date: BookingDateSchema,
    startHour: z
      .number({ error: 'เวลาเริ่มจอง (startHour) ต้องเป็นตัวเลข' })
      .int('เวลาเริ่มจองต้องเป็นจำนวนเต็ม')
      .min(8, 'เวลาเริ่มจองต้องไม่ก่อน 8 นาฬิกา')
      .max(18, 'เวลาเริ่มจองต้องไม่หลัง 18 นาฬิกา'),
    hours: z
      .number({ error: 'จำนวนชั่วโมง (hours) ต้องเป็นตัวเลข' })
      .int('จำนวนชั่วโมงต้องเป็นจำนวนเต็ม')
      .min(1, 'จำนวนชั่วโมงต้องอย่างน้อย 1 ชั่วโมง')
      .max(4, 'จำนวนชั่วโมงต้องไม่เกิน 4 ชั่วโมง'),
  })
  .strict();

// Schema สำหรับการสร้างการจอง
export const createBookingSchema = BaseBookingSchema.refine(
<<<<<<< HEAD
=======
  // refine คือการตรวจสอบเงื่อนไขเพิ่มเติมหลังจากที่ตรวจสอบ schema หลักแล้ว
  // ตรวจสอบว่าเวลาสิ้นสุดการจอง (startHour + hours) ไม่เกิน 20 นาฬิกา
>>>>>>> ea2583c32632727c56cbe29e7656ee416b85c7e1
  (data) => data.startHour + data.hours <= 20,
  {
    message: 'เวลาสิ้นสุดการจอง (startHour + hours) ต้องไม่เกิน 20 นาฬิกา',
    path: ['hours'],
  },
);

// Schema สำหรับการแก้ไขการจอง
export const updateBookingSchema = BaseBookingSchema.partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  })
  .refine(
    (data) => {
      if (data.startHour !== undefined && data.hours !== undefined) {
        return data.startHour + data.hours <= 20;
      }
      return true;
    },
    {
      message: 'เวลาสิ้นสุดการจอง (startHour + hours) ต้องไม่เกิน 20 นาฬิกา',
      path: ['hours'],
    },
  );

// Schema สำหรับ Query String ของการดึงรายการจอง
export const listBookingsQuerySchema = z.object({
  room: BookingRoomSchema.optional(),
  date: BookingDateSchema.optional(),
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

// Schema สำหรับ Query String ของการค้นหาการจอง
export const searchBookingsSchema = z.object({
  q: z
    .string({ error: 'ต้องระบุคำค้น q ใน Query String' })
    .trim()
    .min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

<<<<<<< HEAD
=======
// export dto types สำหรับการใช้งานใน controller
>>>>>>> ea2583c32632727c56cbe29e7656ee416b85c7e1
export type CreateBookingDto = z.infer<typeof createBookingSchema>;
export type UpdateBookingDto = z.infer<typeof updateBookingSchema>;
export type ListBookingsQuery = z.infer<typeof listBookingsQuerySchema>;
export type SearchBookingsQuery = z.infer<typeof searchBookingsSchema>;
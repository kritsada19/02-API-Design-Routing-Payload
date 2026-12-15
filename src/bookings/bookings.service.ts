import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  BOOKING_ROOMS,
  bookings,
  type Booking,
  type BookingRoom,
} from './bookings.data.js';
import type {
  CreateBookingDto,
  UpdateBookingDto,
} from './schemas/booking.schema.js';

@Injectable()
export class BookingsService {
  private items: Booking[] = [...bookings];
  private nextId =
    this.items.reduce((max, item) => Math.max(max, item.id), 0) + 1;

  // เช็คความถูกต้องเลขห้องต้องอยู่ใน BOOKING_ROOMS
  private validateRoom(room?: string): BookingRoom | undefined {
    if (room === undefined) return undefined;
    if (!BOOKING_ROOMS.includes(room as BookingRoom)) {
      throw new BadRequestException(
        `room ต้องเป็นหนึ่งใน: ${BOOKING_ROOMS.join(', ')}`,
      );
    }
    return room as BookingRoom;
  }

  // เช็คความถูกต้องของ date ต้องอยู่ในรูปแบบ YYYY-MM-DD และเป็นวันที่ที่ถูกต้อง
  private validateDate(date?: string): string | undefined {
    if (date === undefined) return undefined;
    if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      throw new BadRequestException('date ต้องอยู่ในรูปแบบ YYYY-MM-DD');
    }

    const [yearStr, monthStr, dayStr] = date.split('-');
    const year = Number(yearStr);
    const month = Number(monthStr);
    const day = Number(dayStr);

    const checkDate = new Date(Date.UTC(year, month - 1, day));
    if (
      checkDate.getUTCFullYear() !== year ||
      checkDate.getUTCMonth() !== month - 1 ||
      checkDate.getUTCDate() !== day
    ) {
      throw new BadRequestException('date ต้องเป็นวันที่ที่ถูกต้องตามรูปแบบ YYYY-MM-DD');
    }

    return date;
  }

  // เช็คข้อมูลที่ส่งเข้ามา
  // ใช้ร่วมกันทั้ง create และ update
  private validatePayload(
    payload: Partial<CreateBookingDto>,
    isCreate: boolean,
  ): void {

    // create ให้เช็คทุก field ว่ามีครบหรือไม่
    // update ให้เช็คเฉพาะ field ที่ส่งมาเท่านั้น

    // ถ้าเป็นการสร้างใหม่ หรือมีการส่งค่า room มา ให้ตรวจสอบความถูกต้องของ room
    if (isCreate || payload.room !== undefined) {
      this.validateRoom(payload.room);
    }

    if (isCreate || payload.bookedBy !== undefined) {
      if (
        typeof payload.bookedBy !== 'string' ||
        payload.bookedBy.length < 1 ||
        payload.bookedBy.length > 80
      ) {
        throw new BadRequestException(
          'bookedBy ต้องเป็นข้อความความยาว 1 ถึง 80 อักขระ',
        );
      }
    }

    if (isCreate || payload.date !== undefined) {
      this.validateDate(payload.date);
    }

    if (isCreate || payload.startHour !== undefined) {
      if (
        typeof payload.startHour !== 'number' ||
        !Number.isInteger(payload.startHour) ||
        payload.startHour < 8 ||
        payload.startHour > 18
      ) {
        throw new BadRequestException(
          'startHour ต้องเป็นจำนวนเต็มตั้งแต่ 8 ถึง 18',
        );
      }
    }

    if (isCreate || payload.hours !== undefined) {
      if (
        typeof payload.hours !== 'number' ||
        !Number.isInteger(payload.hours) ||
        payload.hours < 1 ||
        payload.hours > 4
      ) {
        throw new BadRequestException('hours ต้องเป็นจำนวนเต็มตั้งแต่ 1 ถึง 4');
      }
    }
  }

  // ดึงรายการจองทั้งหมด โดยสามารถกรองด้วย room และ date ได้ และรองรับการแบ่งหน้า (pagination)
  findAll(
    roomParam: string | undefined,
    dateParam: string | undefined,
    page: number,
    limit: number,
  ) {
    const room = this.validateRoom(roomParam);
    const date = this.validateDate(dateParam);

    const filtered = this.items.filter((item) => {
      if (room && item.room !== room) return false;
      if (date && item.date !== date) return false;
      return true;
    });

    const total = filtered.length;
    const totalPages = total === 0 ? 0 : Math.ceil(total / limit);
    const start = (page - 1) * limit;

    return {
      data: filtered.slice(start, start + limit),
      meta: {
        page,
        limit,
        total,
        totalPages,
      },
    };
  }

  // ค้นหาการจองโดยใช้คำค้นหา (keyword) ในชื่อผู้จอง (bookedBy)
  search(q: string | undefined) {
    const keyword = (q ?? '').trim().toLowerCase();
    if (!keyword) {
      return this.items;
    }
    return this.items.filter((item) =>
      item.bookedBy.toLowerCase().includes(keyword),
    );
  }

  // ดึงข้อมูลการจองตามรหัส (id) ของการจอง
  findOne(id: number): Booking {
    const item = this.items.find((entry) => entry.id === id);
    if (!item) {
      throw new NotFoundException(`ไม่พบการจองห้องประชุมรหัส ${id}`);
    }
    return item;
  }

  // สร้างการจองใหม่ โดยตรวจสอบความถูกต้องของข้อมูลก่อนบันทึก
  create(dto: CreateBookingDto): Booking {
    this.validatePayload(dto, true);
    const created: Booking = {
      id: this.nextId++,
      room: dto.room,
      bookedBy: dto.bookedBy,
      date: dto.date,
      startHour: dto.startHour,
      hours: dto.hours,
    };
    this.items.push(created);
    return created;
  }

  // แก้ไขข้อมูลการจองตามรหัส (id) ของการจอง โดยตรวจสอบความถูกต้องของข้อมูลก่อนบันทึก
  update(id: number, dto: UpdateBookingDto): Booking {
    this.validatePayload(dto, false);
    const item = this.findOne(id);

    if (dto.room !== undefined) item.room = dto.room;
    if (dto.bookedBy !== undefined) item.bookedBy = dto.bookedBy;
    if (dto.date !== undefined) item.date = dto.date;
    if (dto.startHour !== undefined) item.startHour = dto.startHour;
    if (dto.hours !== undefined) item.hours = dto.hours;

    return item;
  }

  // ลบการจองตามรหัส (id) ของการจอง
  remove(id: number): void {
    const index = this.items.findIndex((entry) => entry.id === id);
    if (index === -1) {
      throw new NotFoundException(`ไม่พบการจองห้องประชุมรหัส ${id}`);
    }
    this.items.splice(index, 1);
  }
}
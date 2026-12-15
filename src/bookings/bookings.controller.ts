import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { BookingsService } from './bookings.service.js';
import type { Booking } from './bookings.data.js';
import type {
  CreateBookingDto,
  ListBookingsQuery,
  SearchBookingsQuery,
  UpdateBookingDto,
} from './schemas/booking.schema.js';
import {
  createBookingSchema,
  listBookingsQuerySchema,
  searchBookingsSchema,
  updateBookingSchema,
} from './schemas/booking.schema.js';

@Controller({ path: 'bookings', version: '1' })
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  // ใช้ @Query({ schema: listBookingsQuerySchema }) เพื่อให้ NestJS ตรวจสอบ Query String ตาม schema ที่กำหนด
  // GET /bookings?room=R301&date=2026-12-15&page=1&limit=10
  @Get()
  findAll(
    @Query({ schema: listBookingsQuerySchema })
    query: ListBookingsQuery,
  ) {
    return this.bookingsService.findAll(
      query.room,
      query.date,
      query.page,
      query.limit,
    );
  }

  // GET /bookings/search?q=ธนกฤต
  @Get('search')
  search(
    @Query({ schema: searchBookingsSchema })
    query: SearchBookingsQuery,
  ) {
    return { data: this.bookingsService.search(query.q) };
  }

  // GET /bookings/1
  @Get(':id')
<<<<<<< HEAD
=======
  // ใช้ ParseIntPipe เพื่อแปลงค่า id จาก string เป็น number และตรวจสอบความถูกต้องของค่า
>>>>>>> ea2583c32632727c56cbe29e7656ee416b85c7e1
  findOne(@Param('id', ParseIntPipe) id: number): Booking {
    return this.bookingsService.findOne(id);
  }

  // POST /bookings
  @Post()
  create(
    @Body({ schema: createBookingSchema })
    dto: CreateBookingDto,
  ) {
    return this.bookingsService.create(dto);
  }

  // PATCH /bookings/1
  @Patch(':id')
  update(
<<<<<<< HEAD
=======
    // ใช้ ParseIntPipe เพื่อแปลงค่า id จาก string เป็น number และตรวจสอบความถูกต้องของค่า
>>>>>>> ea2583c32632727c56cbe29e7656ee416b85c7e1
    @Param('id', ParseIntPipe) id: number,
    @Body({ schema: updateBookingSchema })
    dto: UpdateBookingDto,
  ) {
    return this.bookingsService.update(id, dto);
  }

  // DELETE /bookings/1
  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.bookingsService.remove(id);
  }
}

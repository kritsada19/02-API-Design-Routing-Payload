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
import { BooksService } from './books.service.js';
import type { Book } from './books.data.js';
import type {
  CreateBookDto,
  QueryBooksDto,
  SearchBooksDto,
  UpdateBookDto,
} from './schemas/book.schema.js';
import {
  CreateBookSchema,
  QueryBooksSchema,
  SearchBooksSchema,
  UpdateBookSchema,
} from './schemas/book.schema.js';

@Controller({ path: 'books', version: '1' })
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  findAll(@Query({ schema: QueryBooksSchema }) query: QueryBooksDto) {
    return this.booksService.findAll(query.category, query.page, query.limit);
  }

  @Get('search')
  search(@Query({ schema: SearchBooksSchema }) query: SearchBooksDto) {
    // Zod จะตรวจสอบว่ามี q และไม่เป็นค่าว่างก่อนถึง handler
    return { data: this.booksService.search(query.q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Book {
    return this.booksService.findOne(id);
  }

  @Post()
  create(@Body({ schema: CreateBookSchema }) dto: CreateBookDto) {
    // Zod จัดการ trim และตรวจสอบชนิดข้อมูลทุก field แล้ว
    return this.booksService.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body({ schema: UpdateBookSchema }) dto: UpdateBookDto,
  ) {
    // Partial Schema อนุญาตให้ส่งเฉพาะ field ที่ต้องการแก้ไข
    return this.booksService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.booksService.remove(id);
  }
}

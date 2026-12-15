import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import { BooksService } from './books.service.js';
<<<<<<< HEAD
import {
  BookIdSchema,
=======
import type { Book } from './books.data.js';
import type {
  CreateBookDto,
  QueryBooksDto,
  SearchBooksDto,
  UpdateBookDto,
} from './schemas/book.schema.js';
import {
>>>>>>> ea2583c32632727c56cbe29e7656ee416b85c7e1
  CreateBookSchema,
  QueryBooksSchema,
  SearchBooksSchema,
  UpdateBookSchema,
<<<<<<< HEAD
  type BookIdDto,
  type CreateBookDto,
  type QueryBooksDto,
  type SearchBooksDto,
  type UpdateBookDto,
=======
>>>>>>> ea2583c32632727c56cbe29e7656ee416b85c7e1
} from './schemas/book.schema.js';

@Controller({ path: 'books', version: '1' })
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
<<<<<<< HEAD
  findAll(
    @Query(new ZodValidationPipe(QueryBooksSchema)) query: QueryBooksDto,
  ) {
    return this.booksService.findAll(query);
  }

  @Get('search')
  async search(
    @Query(new ZodValidationPipe(SearchBooksSchema)) { q }: SearchBooksDto,
  ) {
    return { data: await this.booksService.search(q) };
=======
  findAll(@Query({ schema: QueryBooksSchema }) query: QueryBooksDto) {
    return this.booksService.findAll(query.category, query.page, query.limit);
  }

  @Get('search')
  search(@Query({ schema: SearchBooksSchema }) query: SearchBooksDto) {
    // Zod จะตรวจสอบว่ามี q และไม่เป็นค่าว่างก่อนถึง handler
    return { data: this.booksService.search(query.q) };
>>>>>>> ea2583c32632727c56cbe29e7656ee416b85c7e1
  }

  @Get(':id')
  findOne(@Param(new ZodValidationPipe(BookIdSchema)) { id }: BookIdDto) {
    return this.booksService.findOne(id);
  }
  @Post()
<<<<<<< HEAD
  create(@Body(new ZodValidationPipe(CreateBookSchema)) dto: CreateBookDto) {
=======
  create(@Body({ schema: CreateBookSchema }) dto: CreateBookDto) {
    // Zod จัดการ trim และตรวจสอบชนิดข้อมูลทุก field แล้ว
>>>>>>> ea2583c32632727c56cbe29e7656ee416b85c7e1
    return this.booksService.create(dto);
  }

  @Patch(':id')
  update(
<<<<<<< HEAD
    @Param(new ZodValidationPipe(BookIdSchema)) { id }: BookIdDto,
    @Body(new ZodValidationPipe(UpdateBookSchema)) dto: UpdateBookDto,
  ) {
=======
    @Param('id', ParseIntPipe) id: number,
    @Body({ schema: UpdateBookSchema }) dto: UpdateBookDto,
  ) {
    // Partial Schema อนุญาตให้ส่งเฉพาะ field ที่ต้องการแก้ไข
>>>>>>> ea2583c32632727c56cbe29e7656ee416b85c7e1
    return this.booksService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
<<<<<<< HEAD
  async remove(
    @Param(new ZodValidationPipe(BookIdSchema)) { id }: BookIdDto,
  ): Promise<void> {
    await this.booksService.remove(id);
=======
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.booksService.remove(id);
>>>>>>> ea2583c32632727c56cbe29e7656ee416b85c7e1
  }
}

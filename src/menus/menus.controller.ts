import {
  BadRequestException,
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
import type { CreateMenuDto } from './dto/create-menu.dto.js';
import type { UpdateMenuDto } from './dto/update-menu.dto.js';
import { MenusService } from './menus.service.js';

// จำกัดจำนวนรายการสูงสุดที่สามารถดึงข้อมูลได้ต่อครั้ง
const MAX_LIMIT = 50;

@Controller({ path: 'menus', version: '1' })
export class MenusController {
  constructor(private readonly menusService: MenusService) {}

  // Method: GET 
  // Ex. GET /menus?shop=ร้านข้าวมันไก่ล้ำจันทร์&maxPrice=50&page=1&limit=10
  @Get()
  findAll(
    @Query('shop') shop?: string,
    @Query('maxPrice') maxPrice?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    const pageNumber = Number(page);
    const limitNumber = Number(limit);

    // ตรวจสอบว่า page เป็นจำนวนเต็มและต้องเป็น 1 ขึ้นไป
    if (!Number.isInteger(pageNumber) || pageNumber < 1) {
      throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
    }

    // ตรวจสอบว่า limit เป็นจำนวนเต็มและอยู่ในช่วงที่กำหนด
    if (
      !Number.isInteger(limitNumber) ||
      limitNumber < 1 ||
      limitNumber > MAX_LIMIT
    ) {
      throw new BadRequestException(
        `limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`,
      );
    }

    // ส่งค่าพารามิเตอร์ไปยัง service เพื่อดึงข้อมูลเมนูทั้งหมดตามเงื่อนไขที่กำหนด
    return this.menusService.findAll(shop, maxPrice, pageNumber, limitNumber);
  }

  // Method: GET /menus/search?q=...
  @Get('search')
  search(@Query('q') q?: string) {
    // ส่งค่า q จาก query ไปยัง service เพื่อค้นหาเมนูตามคำค้น
    return this.menusService.search(q);
  }

  // Method: GET /menus/:id
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    // ส่งค่า id จาก param ไปยัง service เพื่อค้นหาเมนูตามรหัส
    return this.menusService.findOne(id);
  }

  // Method: POST
  @Post()
  create(@Body() dto: CreateMenuDto) {
    // ส่งค่าจาก body ไปยัง service เพื่อสร้างเมนูใหม่
    return this.menusService.create(dto);
  }

  // Method: PATCH /menus/:id
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateMenuDto) {
    // ส่งค่า id จาก param และข้อมูลจาก body ไปยัง service เพื่อแก้ไขเมนู
    return this.menusService.update(id, dto);
  }

  // Method: DELETE /menus/:id
  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.menusService.remove(id);
  }
}
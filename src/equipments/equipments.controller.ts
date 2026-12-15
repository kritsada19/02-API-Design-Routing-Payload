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
<<<<<<< HEAD
import { z } from 'zod';
import { EquipmentsService } from './equipments.service.js';
=======
import { EquipmentsService } from './equipments.service.js';
import type { Equipment } from './equipments.data.js';
>>>>>>> ea2583c32632727c56cbe29e7656ee416b85c7e1
import type {
  CreateEquipmentDto,
  ListEquipmentsQuery,
  SearchEquipmentsQuery,
  UpdateEquipmentDto,
} from './schemas/equipment.schema.js';
import {
  createEquipmentSchema,
  listEquipmentsQuerySchema,
  searchEquipmentsSchema,
  updateEquipmentSchema,
} from './schemas/equipment.schema.js';

const equipmentIdSchema = z.coerce.number().int().positive();

@Controller({ path: 'equipments', version: '1' })
export class EquipmentsController {
  constructor(private readonly equipmentsService: EquipmentsService) {}

  // ดึงรายการอุปกรณ์ทั้งหมด โดยสามารถกรองตาม category และแบ่งหน้าได้
  // GET /equipments?category=...&page=...&limit=...
  @Get()
  findAll(
    @Query({ schema: listEquipmentsQuerySchema })
    query: ListEquipmentsQuery,
  ) {
    return this.equipmentsService.findAll(
      {
        category: query.category,
        page: query.page,
        limit: query.limit,
      },
    );
  }

  // ค้นหาอุปกรณ์ตามคำค้น (keyword) โดยใช้ query parameter "q"
  // GET /equipments/search?q=...
  @Get('search')
  search(
    @Query({ schema: searchEquipmentsSchema })
    query: SearchEquipmentsQuery,
  ) {
    return { data: this.equipmentsService.search(query.q) };
  }

  // ดึงข้อมูลอุปกรณ์ตาม ID
  // GET /equipments/:id
  @Get(':id')
  findOne(
    @Param('id', { schema: equipmentIdSchema })
    id: number,
  ) {
    return this.equipmentsService.findOne(id);
  }

  // สร้างอุปกรณ์ใหม่
  // POST /equipments
  @Post()
  create(
    @Body({ schema: createEquipmentSchema })
    dto: CreateEquipmentDto,
  ) {
    return this.equipmentsService.create(dto);
  }

  // ยืมอุปกรณ์ตาม ID
  // POST /equipments/:id/borrow
  @Post(':id/borrow')
  borrow(
    @Param('id', { schema: equipmentIdSchema })
    id: number,
  ) {
    return this.equipmentsService.borrow(id);
  }

  // แก้ไขข้อมูลอุปกรณ์ตาม ID
  // PATCH /equipments/:id
  @Patch(':id')
  update(
    @Param('id', { schema: equipmentIdSchema })
    id: number,
    @Body({ schema: updateEquipmentSchema })
    dto: UpdateEquipmentDto,
  ) {
    return this.equipmentsService.update(id, dto);
  }

  // ลบอุปกรณ์ตาม ID
  // DELETE /equipments/:id
  @Delete(':id')
  @HttpCode(204)
  async remove(
    @Param('id', { schema: equipmentIdSchema })
    id: number,
  ): Promise<void> {
    await this.equipmentsService.remove(id);
  }
}
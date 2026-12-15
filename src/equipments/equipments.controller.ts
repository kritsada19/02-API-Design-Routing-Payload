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
import { EquipmentsService } from './equipments.service.js';
import type { Equipment } from './equipments.data.js';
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

@Controller({ path: 'equipments', version: '1' })
export class EquipmentsController {
  constructor(private readonly equipmentsService: EquipmentsService) {}

  @Get()
  findAll(
    @Query({ schema: listEquipmentsQuerySchema })
    query: ListEquipmentsQuery,
  ) {
    return this.equipmentsService.findAll(
      query.category,
      query.page,
      query.limit,
    );
  }

  @Get('search')
  search(
    @Query({ schema: searchEquipmentsSchema })
    query: SearchEquipmentsQuery,
  ) {
    return { data: this.equipmentsService.search(query.q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Equipment {
    return this.equipmentsService.findOne(id);
  }

  @Post()
  create(
    @Body({ schema: createEquipmentSchema })
    dto: CreateEquipmentDto,
  ) {
    return this.equipmentsService.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body({ schema: updateEquipmentSchema })
    dto: UpdateEquipmentDto,
  ) {
    return this.equipmentsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.equipmentsService.remove(id);
  }
}
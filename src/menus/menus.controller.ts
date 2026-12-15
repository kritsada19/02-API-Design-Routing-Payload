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
import { MenusService } from './menus.service.js';
import type { Menu } from './menus.data.js';
import type {
  CreateMenuDto,
  ListMenusQuery,
  SearchMenusQuery,
  UpdateMenuDto,
} from './schemas/menu.schema.js';
import {
  createMenuSchema,
  listMenusQuerySchema,
  searchMenusSchema,
  updateMenuSchema,
} from './schemas/menu.schema.js';

@Controller({ path: 'menus', version: '1' })
export class MenusController {
  constructor(private readonly menusService: MenusService) {}

  @Get()
  findAll(
    @Query({ schema: listMenusQuerySchema })
    query: ListMenusQuery,
  ) {
    return this.menusService.findAll(
      query.category,
      query.maxPrice,
      query.page,
      query.limit,
    );
  }

  @Get('search')
  search(
    @Query({ schema: searchMenusSchema })
    query: SearchMenusQuery,
  ) {
    return { data: this.menusService.search(query.q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Menu {
    return this.menusService.findOne(id);
  }

  @Post()
  create(
    @Body({ schema: createMenuSchema })
    dto: CreateMenuDto,
  ) {
    return this.menusService.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body({ schema: updateMenuSchema })
    dto: UpdateMenuDto,
  ) {
    return this.menusService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.menusService.remove(id);
  }
}
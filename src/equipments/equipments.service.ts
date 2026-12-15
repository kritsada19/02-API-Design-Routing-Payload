import { Injectable, NotFoundException } from '@nestjs/common';
import {
  equipments,
  type Equipment,
  type EquipmentType,
} from './equipments.data.js';
import type {
  CreateEquipmentDto,
  UpdateEquipmentDto,
} from './schemas/equipment.schema.js';

@Injectable()
export class EquipmentsService {
  private items: Equipment[] = [...equipments];
  private nextId =
    this.items.reduce((max, item) => Math.max(max, item.id), 0) + 1;

  findAll(category: EquipmentType | undefined, page: number, limit: number) {
    const filtered = this.items.filter(
      (item) => category === undefined || item.type === category,
    );
    const total = filtered.length;
    const totalPages = total === 0 ? 0 : Math.ceil(total / limit);
    const start = (page - 1) * limit;

    return {
      data: filtered.slice(start, start + limit),
      meta: { page, limit, total, totalPages },
    };
  }

  search(q: string | undefined) {
    const keyword = (q ?? '').trim().toLowerCase();
    if (!keyword) return this.items;
    return this.items.filter((item) =>
      item.name.toLowerCase().includes(keyword),
    );
  }

  findOne(id: number): Equipment {
    const item = this.items.find((entry) => entry.id === id);
    if (!item) throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    return item;
  }

  create(dto: CreateEquipmentDto): Equipment {
    const { category, ...equipment } = dto;
    const created: Equipment = { id: this.nextId++, type: category, ...equipment };
    this.items.push(created);
    return created;
  }

  update(id: number, dto: UpdateEquipmentDto): Equipment {
    const item = this.findOne(id);
    Object.assign(item, dto);
    return item;
  }

  remove(id: number): void {
    const index = this.items.findIndex((entry) => entry.id === id);
    if (index === -1) throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    this.items.splice(index, 1);
  }
}

import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  EQUIPMENT_STATUSES,
  EQUIPMENT_TYPES,
  equipments,
  type Equipment,
  type EquipmentStatus,
  type EquipmentType,
} from './equipments.data.js';
import type { CreateEquipmentDto } from './dto/create-equipment.dto.js';
import type { UpdateEquipmentDto } from './dto/update-equipment.dto.js';

@Injectable()
export class EquipmentsService {
  private items: Equipment[] = [...equipments];
  private nextId =
    this.items.reduce((max, item) => Math.max(max, item.id), 0) + 1;

  private validateType(type?: string): EquipmentType | undefined {
    if (type === undefined) return undefined;
    if (!EQUIPMENT_TYPES.includes(type as EquipmentType)) {
      throw new BadRequestException(
        `type ต้องเป็นหนึ่งใน: ${EQUIPMENT_TYPES.join(', ')}`,
      );
    }
    return type as EquipmentType;
  }

  private validateStatus(status?: string): EquipmentStatus | undefined {
    if (status === undefined) return undefined;
    if (!EQUIPMENT_STATUSES.includes(status as EquipmentStatus)) {
      throw new BadRequestException(
        `status ต้องเป็นหนึ่งใน: ${EQUIPMENT_STATUSES.join(', ')}`,
      );
    }
    return status as EquipmentStatus;
  }

  private validatePayload(
    payload: Partial<CreateEquipmentDto>,
    isCreate: boolean,
  ): void {
    if (isCreate || payload.name !== undefined) {
      if (
        typeof payload.name !== 'string' ||
        payload.name.length < 1 ||
        payload.name.length > 120
      ) {
        throw new BadRequestException(
          'name ต้องเป็นข้อความความยาว 1 ถึง 120 อักขระ',
        );
      }
    }

    if (isCreate || payload.type !== undefined) {
      this.validateType(payload.type);
    }

    if (isCreate || payload.status !== undefined) {
      this.validateStatus(payload.status);
    }

    if (isCreate || payload.pricePerDay !== undefined) {
      if (
        typeof payload.pricePerDay !== 'number' ||
        !Number.isInteger(payload.pricePerDay) ||
        payload.pricePerDay < 0 ||
        payload.pricePerDay > 5000
      ) {
        throw new BadRequestException(
          'pricePerDay ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5000',
        );
      }
    }

    if (isCreate || payload.year !== undefined) {
      if (
        typeof payload.year !== 'number' ||
        !Number.isInteger(payload.year) ||
        payload.year < 2550 ||
        payload.year > 2569
      ) {
        throw new BadRequestException('year ต้องเป็นจำนวนเต็มตั้งแต่ 2550 ถึง 2569');
      }
    }
  }

  findAll(
    typeParam: string | undefined,
    statusParam: string | undefined,
    page: number,
    limit: number,
  ) {
    const type = this.validateType(typeParam);
    const status = this.validateStatus(statusParam);

    const filtered = this.items.filter((item) => {
      if (type && item.type !== type) return false;
      if (status && item.status !== status) return false;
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

  search(q: string | undefined) {
    const keyword = (q ?? '').trim().toLowerCase();
    if (!keyword) {
      return this.items;
    }
    return this.items.filter((item) =>
      item.name.toLowerCase().includes(keyword),
    );
  }

  findOne(id: number): Equipment {
    const item = this.items.find((entry) => entry.id === id);
    if (!item) {
      throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    }
    return item;
  }

  create(dto: CreateEquipmentDto): Equipment {
    this.validatePayload(dto, true);
    const created: Equipment = {
      id: this.nextId++,
      name: dto.name,
      type: dto.type,
      status: dto.status,
      pricePerDay: dto.pricePerDay,
      year: dto.year,
    };
    this.items.push(created);
    return created;
  }

  update(id: number, dto: UpdateEquipmentDto): Equipment {
    this.validatePayload(dto, false);
    const item = this.findOne(id);

    if (dto.name !== undefined) item.name = dto.name;
    if (dto.type !== undefined) item.type = dto.type;
    if (dto.status !== undefined) item.status = dto.status;
    if (dto.pricePerDay !== undefined) item.pricePerDay = dto.pricePerDay;
    if (dto.year !== undefined) item.year = dto.year;

    return item;
  }

  remove(id: number): void {
    const index = this.items.findIndex((entry) => entry.id === id);
    if (index === -1) {
      throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    }
    this.items.splice(index, 1);
  }
}

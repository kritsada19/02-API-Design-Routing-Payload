import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma, type Equipment } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type {
  CreateEquipmentDto,
  QueryEquipmentsDto,
  UpdateEquipmentDto,
} from './schemas/equipment.schema.js';

@Injectable()
export class EquipmentsService {
  constructor(private readonly prisma: PrismaService) {}

  // ดึงรายการอุปกรณ์ทั้งหมด โดยสามารถกรองตาม category และแบ่งหน้าได้
  async findAll({ category, page, limit }: QueryEquipmentsDto) {
    const where = category ? { category } : {};

    // ดึงจำนวนทั้งหมดและข้อมูลอุปกรณ์พร้อมกัน
    const [total, data] = await Promise.all([
      this.prisma.equipment.count({ where }),

      this.prisma.equipment.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { id: 'asc' },
      }),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      data: data.map((equipment) => this.toResponse(equipment)),
      meta: { page, limit, total, totalPages },
    };
  }

  // ค้นหาอุปกรณ์ตามคำค้น (keyword) โดยใช้ query parameter "q"
  async search(keyword: string) {
    const needle = keyword.toLowerCase();

    // ใช้ Prisma raw query เพื่อค้นหาอุปกรณ์ที่ตรงกับคำค้นใน name, assetCode หรือ category
    const rows = await this.prisma.$queryRaw<Equipment[]>`
      SELECT id, name, assetCode, category, pricePerDay, stock
      FROM equipments
      WHERE LOCATE(
        CAST(${needle} AS BINARY),
        CAST(LOWER(CONCAT(name, ' ', assetCode, ' ', category)) AS BINARY)
      ) > 0
      ORDER BY id ASC
    `;

    return rows.map((equipment) => this.toResponse(equipment));
  }

  // ดึงข้อมูลอุปกรณ์ตาม ID
  async findOne(id: number) {
    const equipment = await this.prisma.equipment.findUnique({
      where: { id },
    });

    if (!equipment) {
      throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    }

    return this.toResponse(equipment);
  }

  // สร้างอุปกรณ์ใหม่
  async create(data: CreateEquipmentDto) {
    try {
      const equipment = await this.prisma.equipment.create({ data });
      return this.toResponse(equipment);
    } catch (error) {
      throw this.toHttpError(error);
    }
  }

  // แก้ไขข้อมูลอุปกรณ์ตาม ID
  async update(id: number, data: UpdateEquipmentDto) {
    try {
      const equipment = await this.prisma.equipment.update({
        where: { id },
        data,
      });

      return this.toResponse(equipment);
    } catch (error) {
      throw this.toHttpError(error, id);
    }
  }

  // ลบอุปกรณ์ตาม ID
  async remove(id: number): Promise<void> {
    try {
      await this.prisma.equipment.delete({
        where: { id },
      });
    } catch (error) {
      throw this.toHttpError(error, id);
    }
  }

  // ลดจำนวน stock ของอุปกรณ์ตาม ID (ยืมอุปกรณ์)
  async borrow(id: number) {
    // ตรวจสอบว่าอุปกรณ์มีอยู่หรือไม่
    const equipment = await this.prisma.equipment.findUnique({
      where: { id },
    });

    if (!equipment) {
      throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    }

    // ใช้ updateMany เพื่อลด stock ลง 1 เฉพาะกรณีที่ stock > 0
    const result = await this.prisma.equipment.updateMany({
      where: {
        id,
        stock: {
          gt: 0,
        },
      },
      data: {
        stock: {
          decrement: 1,
        },
      },
    });

    if (result.count === 0) {
      throw new BadRequestException({
        statusCode: 400,
        message: 'ไม่สามารถยืมอุปกรณ์ได้ เนื่องจาก stock เป็นศูนย์',
        errors: [
          {
            field: 'stock',
            message: 'stock ต้องมากกว่า 0',
          },
        ],
      });
    }

    // ดึงข้อมูลอุปกรณ์ที่อัปเดตแล้วเพื่อส่งกลับ
    const updatedEquipment = await this.prisma.equipment.findUniqueOrThrow({
      where: { id },
    });

    return this.toResponse(updatedEquipment);
  }

  // แปลงข้อมูลอุปกรณ์จาก Prisma model เป็น response object
  private toResponse(equipment: Equipment) {
    return {
      ...equipment,
      pricePerDay: equipment.pricePerDay.toNumber(),
    };
  }

  // แปลงข้อผิดพลาดจาก Prisma เป็น HTTP error ที่เหมาะสม
  private toHttpError(error: unknown, id?: number): unknown {
    if (!(error instanceof Prisma.PrismaClientKnownRequestError)) {
      return error;
    }

    if (error.code === 'P2025' && id !== undefined) {
      return new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    }

    if (error.code === 'P2002') {
      return new ConflictException({
        statusCode: 409,
        message: 'ข้อมูลซ้ำกับรายการที่มีอยู่แล้ว',
        errors: [
          {
            field: 'assetCode',
            message: 'รหัสทรัพย์สินนี้ถูกใช้ไปแล้ว',
          },
        ],
      });
    }

    if (error.code === 'P2000') {
      const details = error.meta?.driverAdapterError as
        | {
            cause?: { column?: string };
          }
        | undefined;

      const column = details?.cause?.column ?? error.meta?.column_name;

      return new BadRequestException({
        statusCode: 400,
        message: 'ข้อมูลที่ส่งมาไม่ถูกต้อง',
        errors: [
          {
            field: typeof column === 'string' ? column : 'body',
            message: 'ข้อความยาวเกินขนาดที่ฐานข้อมูลรับได้',
          },
        ],
      });
    }

    return error;
  }
}

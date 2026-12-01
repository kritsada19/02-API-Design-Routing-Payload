import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  MENU_CATEGORIES,
  menus,
  type Menu,
  type MenuCategory,
} from './menus.data.js';
import type { CreateMenuDto } from './dto/create-menu.dto.js';
import type { UpdateMenuDto } from './dto/update-menu.dto.js';

@Injectable()
export class MenusService {
  private items: Menu[] = [...menus];

  // หาค่า id ถัดไปสำหรับเมนูใหม่
  // นับรวม id ของเมนูที่มีอยู่แล้วใน items และเพิ่มค่า 1
  private nextId =
    this.items.reduce((max, item) => Math.max(max, item.id), 0) + 1;

  // ตรวจสอบความถูกต้องของ category ต้องอยู่ใน MENU_CATEGORIES
  private validateCategory(category?: string): MenuCategory | undefined {
    if (category === undefined) return undefined;
    if (!MENU_CATEGORIES.includes(category as MenuCategory)) {
      throw new BadRequestException(
        `category ต้องเป็นหนึ่งใน: ${MENU_CATEGORIES.join(', ')}`,
      );
    }
    return category as MenuCategory;
  }

  // เช็คความถูกต้องของ maxPrice(ราคาสูงสุดที่จะค้นหา) ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป
  private validateMaxPrice(maxPrice?: string): number | undefined {
    if (maxPrice === undefined) return undefined;
    if (!/^-?\d+$/.test(maxPrice.trim())) {
      throw new BadRequestException('maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }
    const parsed = Number(maxPrice);
    if (!Number.isInteger(parsed) || parsed < 0) {
      throw new BadRequestException('maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }
    return parsed;
  }

  // ตรวจสอบความถูกต้องของ payload สำหรับการสร้างหรือแก้ไขเมนู
  private validatePayload(
    payload: Partial<CreateMenuDto>,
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

    if (isCreate || payload.shop !== undefined) {
      if (
        typeof payload.shop !== 'string' ||
        payload.shop.length < 1 ||
        payload.shop.length > 60
      ) {
        throw new BadRequestException('shop ต้องเป็นข้อความความยาว 1 ถึง 60 อักขระ');
      }
    }

    if (isCreate || payload.category !== undefined) {
      this.validateCategory(payload.category);
    }

    if (isCreate || payload.price !== undefined) {
      if (
        typeof payload.price !== 'number' ||
        !Number.isInteger(payload.price) ||
        payload.price < 10 ||
        payload.price > 500
      ) {
        throw new BadRequestException('price ต้องเป็นจำนวนเต็มตั้งแต่ 10 ถึง 500');
      }
    }

    if (isCreate || payload.spicyLevel !== undefined) {
      if (
        typeof payload.spicyLevel !== 'number' ||
        !Number.isInteger(payload.spicyLevel) ||
        payload.spicyLevel < 0 ||
        payload.spicyLevel > 5
      ) {
        throw new BadRequestException('spicyLevel ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5');
      }
    }
  }

  // ดึงข้อมูลเมนูทั้งหมดตามเงื่อนไขที่กำหนด
  findAll(
    shopParam: string | undefined,
    maxPriceParam: string | undefined,
    page: number,
    limit: number,
  ) {
    const maxPrice = this.validateMaxPrice(maxPriceParam);
    const shopKeyword = shopParam?.trim().toLowerCase();

    const filtered = this.items.filter((item) => {
      if (shopKeyword && !item.shop.toLowerCase().includes(shopKeyword)) {
        return false;
      }
      if (maxPrice !== undefined && item.price > maxPrice) {
        return false;
      }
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

  // ค้นหาเมนูตามคำค้น (q) ในชื่อเมนูและชื่อร้าน
  search(q: string | undefined) {
    const keyword = (q ?? '').trim().toLowerCase();
    if (!keyword) {
      return this.items;
    }
    return this.items.filter(
      (item) =>
        item.name.toLowerCase().includes(keyword) ||
        item.shop.toLowerCase().includes(keyword),
    );
  }

  // ดึงข้อมูลเมนูตามรหัส (id) ของเมนู
  findOne(id: number): Menu {
    const item = this.items.find((entry) => entry.id === id);
    if (!item) {
      throw new NotFoundException(`ไม่พบรายการอาหารรหัส ${id}`);
    }
    return item;
  }

  // สร้างเมนูใหม่
  create(dto: CreateMenuDto): Menu {
    this.validatePayload(dto, true);
    const created: Menu = {
      id: this.nextId++,
      name: dto.name,
      shop: dto.shop,
      category: dto.category,
      price: dto.price,
      spicyLevel: dto.spicyLevel,
    };
    this.items.push(created);
    return created;
  }

  // แก้ไขเมนูตามรหัส (id) ของเมนู
  update(id: number, dto: UpdateMenuDto): Menu {
    this.validatePayload(dto, false);
    const item = this.findOne(id);

    if (dto.name !== undefined) item.name = dto.name;
    if (dto.shop !== undefined) item.shop = dto.shop;
    if (dto.category !== undefined) item.category = dto.category;
    if (dto.price !== undefined) item.price = dto.price;
    if (dto.spicyLevel !== undefined) item.spicyLevel = dto.spicyLevel;

    return item;
  }

  // ลบเมนูตามรหัส (id) ของเมนู
  remove(id: number): void {
    const index = this.items.findIndex((entry) => entry.id === id);
    if (index === -1) {
      throw new NotFoundException(`ไม่พบรายการอาหารรหัส ${id}`);
    }
    this.items.splice(index, 1);
  }
}

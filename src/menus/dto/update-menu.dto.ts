// dto/update-menu.dto.ts
import type { MenuCategory } from '../menus.data.js';

// ข้อมูลที่ใช้ในการแก้ไขเมนู
export class UpdateMenuDto {
  name?: string;
  shop?: string;
  category?: MenuCategory;
  price?: number;
  spicyLevel?: number;
}
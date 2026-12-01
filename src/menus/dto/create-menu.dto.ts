// dto/create-menu.dto.ts
import type { MenuCategory } from '../menus.data.js';

// ข้อมูลที่ใช้ในการสร้างเมนูใหม่
export class CreateMenuDto {
  name!: string;
  shop!: string;
  category!: MenuCategory;
  price!: number;
  spicyLevel!: number;
}

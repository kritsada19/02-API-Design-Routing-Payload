export type MenuCategory = 'rice' | 'noodle' | 'drink' | 'dessert';

export const MENU_CATEGORIES: MenuCategory[] = [
  'rice',
  'noodle',
  'drink',
  'dessert',
];

export type Menu = {
  id: number;
  name: string;
  shop: string;
  category: MenuCategory;
  price: number;
  spicyLevel: number;
};

// ข้อมูลเมนูอาหารตัวอย่าง
export const menus: Menu[] = [
  {
    id: 1,
    name: 'ข้าวมันไก่ต้มสับพิเศษ',
    shop: 'ร้านข้าวมันไก่ล้ำจันทร์',
    category: 'rice',
    price: 50,
    spicyLevel: 1,
  },
  {
    id: 2,
    name: 'กะเพราหมูกรอบราดข้าวไข่ดาว',
    shop: 'ครัวป้าผาตามสั่ง',
    category: 'rice',
    price: 65,
    spicyLevel: 4,
  },
  {
    id: 3,
    name: 'ก๋วยเตี๋ยวเรือหมูน้ำตกชามพิเศษ',
    shop: 'ก๋วยเตี๋ยวเรือท่าเรือ',
    category: 'noodle',
    price: 55,
    spicyLevel: 3,
  },
  {
    id: 4,
    name: 'บะหมี่เกี๊ยวหมูแดงย่างน้ำผึ้ง',
    shop: 'บะหมี่เกี๊ยวอากง',
    category: 'noodle',
    price: 60,
    spicyLevel: 1,
  },
  {
    id: 5,
    name: 'ชาเย็นนมสดเข้มข้น',
    shop: 'ร้านหนองหอมจาง',
    category: 'drink',
    price: 35,
    spicyLevel: 0,
  },
  {
    id: 6,
    name: 'อเมริกาโน่เย็นคั่วกลาง',
    shop: 'Relax Corner Coffee',
    category: 'drink',
    price: 45,
    spicyLevel: 0,
  },
  {
    id: 7,
    name: 'ข้าวเหนียวมะม่วงน้ำกะทิสด',
    shop: 'ขนมหวานแม่ศรี',
    category: 'dessert',
    price: 60,
    spicyLevel: 0,
  },
  {
    id: 8,
    name: 'บัวลอยไข่หวานเผือกหอม',
    shop: 'ขนมหวานแม่ศรี',
    category: 'dessert',
    price: 40,
    spicyLevel: 0,
  },
  {
    id: 9,
    name: 'ข้าวผัดต้มยำกุ้งสด',
    shop: 'ครัวป้าผาตามสั่ง',
    category: 'rice',
    price: 70,
    spicyLevel: 5,
  },
  {
    id: 10,
    name: 'ผัดไทยกุ้งสดเส้นจันท์',
    shop: 'ผัดไทยบ้านสวน',
    category: 'noodle',
    price: 60,
    spicyLevel: 2,
  },
];
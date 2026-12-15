export type EquipmentCategory = 'camera' | 'laptop' | 'sensor' | 'projector';

export const EQUIPMENT_CATEGORIES: EquipmentCategory[] = [
  'camera',
  'laptop',
  'sensor',
  'projector',
];

export type Equipment = {
  id: number;
  name: string;
  assetCode: string;
  category: EquipmentCategory;
  pricePerDay: number;
  stock: number;
};

export const equipments: Equipment[] = [
  {
    id: 1,
    assetCode: 'EQ-001',
    name: 'กล้อง DSLR Canon EOS 90D พร้อมเลนส์ 18-135mm',
    category: 'camera',
    pricePerDay: 450.0,
    stock: 5,
  },
  {
    id: 2,
    assetCode: 'EQ-002',
    name: 'โน้ตบุ๊ก ThinkPad X1 Carbon Gen 11',
    category: 'laptop',
    pricePerDay: 650.0,
    stock: 3,
  },
  {
    id: 3,
    assetCode: 'EQ-003',
    name: 'เซ็นเซอร์วัดอุณหภูมิและความชื้นแบบไร้สาย รุ่น TH-200',
    category: 'sensor',
    pricePerDay: 120.0,
    stock: 10,
  },
  {
    id: 4,
    assetCode: 'EQ-004',
    name: 'โปรเจกเตอร์ Epson EB-X51 ความสว่าง 3800 ANSI Lumens',
    category: 'projector',
    pricePerDay: 500.0,
    stock: 4,
  },
  {
    id: 5,
    assetCode: 'EQ-005',
    name: 'กล้อง Mirrorless Sony Alpha A7 IV',
    category: 'camera',
    pricePerDay: 800.0,
    stock: 2,
  },
  {
    id: 6,
    assetCode: 'EQ-006',
    name: 'โน้ตบุ๊ก MacBook Air M2 13-inch',
    category: 'laptop',
    pricePerDay: 700.0,
    stock: 5,
  },
  {
    id: 7,
    assetCode: 'EQ-007',
    name: 'เซ็นเซอร์ตรวจจับการเคลื่อนไหวอินฟราเรด รุ่น PIR-40',
    category: 'sensor',
    pricePerDay: 90.0,
    stock: 8,
  },
  {
    id: 8,
    assetCode: 'EQ-008',
    name: 'โปรเจกเตอร์พกพา BenQ GV30 รองรับระบบไร้สาย',
    category: 'projector',
    pricePerDay: 420.0,
    stock: 3,
  },
  {
    id: 9,
    assetCode: 'EQ-009',
    name: 'กล้อง Action Camera GoPro HERO12 Black',
    category: 'camera',
    pricePerDay: 350.0,
    stock: 6,
  },
  {
    id: 10,
    assetCode: 'EQ-010',
    name: 'โน้ตบุ๊ก Dell Latitude 5440 สำหรับงานพัฒนาซอฟต์แวร์',
    category: 'laptop',
    pricePerDay: 550.0,
    stock: 4,
  },
];

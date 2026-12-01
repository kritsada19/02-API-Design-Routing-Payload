export type EquipmentType = 'camera' | 'laptop' | 'sensor' | 'projector';
export type EquipmentStatus = 'available' | 'borrowed' | 'repair';

export const EQUIPMENT_TYPES: EquipmentType[] = [
  'camera',
  'laptop',
  'sensor',
  'projector',
];

export const EQUIPMENT_STATUSES: EquipmentStatus[] = [
  'available',
  'borrowed',
  'repair',
];

export type Equipment = {
  id: number;
  name: string;
  type: EquipmentType;
  status: EquipmentStatus;
  pricePerDay: number;
  year: number;
};

export const equipments: Equipment[] = [
  {
    id: 1,
    name: 'กล้อง DSLR Canon EOS 90D พร้อมเลนส์ 18-135mm',
    type: 'camera',
    status: 'available',
    pricePerDay: 450,
    year: 2564,
  },
  {
    id: 2,
    name: 'โน้ตบุ๊ก ThinkPad X1 Carbon Gen 11',
    type: 'laptop',
    status: 'borrowed',
    pricePerDay: 650,
    year: 2566,
  },
  {
    id: 3,
    name: 'เซ็นเซอร์วัดอุณหภูมิและความชื้นแบบไร้สาย รุ่น TH-200',
    type: 'sensor',
    status: 'available',
    pricePerDay: 120,
    year: 2565,
  },
  {
    id: 4,
    name: 'โปรเจกเตอร์ Epson EB-X51 ความสว่าง 3800 ANSI Lumens',
    type: 'projector',
    status: 'available',
    pricePerDay: 500,
    year: 2563,
  },
  {
    id: 5,
    name: 'กล้อง Mirrorless Sony Alpha A7 IV',
    type: 'camera',
    status: 'repair',
    pricePerDay: 800,
    year: 2567,
  },
  {
    id: 6,
    name: 'โน้ตบุ๊ก MacBook Air M2 13-inch',
    type: 'laptop',
    status: 'available',
    pricePerDay: 700,
    year: 2566,
  },
  {
    id: 7,
    name: 'เซ็นเซอร์ตรวจจับการเคลื่อนไหวอินฟราเรด รุ่น PIR-40',
    type: 'sensor',
    status: 'borrowed',
    pricePerDay: 90,
    year: 2562,
  },
  {
    id: 8,
    name: 'โปรเจกเตอร์พกพา BenQ GV30 รองรับระบบไร้สาย',
    type: 'projector',
    status: 'borrowed',
    pricePerDay: 420,
    year: 2568,
  },
  {
    id: 9,
    name: 'กล้อง Action Camera GoPro HERO12 Black',
    type: 'camera',
    status: 'available',
    pricePerDay: 350,
    year: 2567,
  },
  {
    id: 10,
    name: 'โน้ตบุ๊ก Dell Latitude 5440 สำหรับงานพัฒนาซอฟต์แวร์',
    type: 'laptop',
    status: 'available',
    pricePerDay: 550,
    year: 2569,
  },
];
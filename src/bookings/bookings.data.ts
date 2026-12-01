export type BookingRoom = 'R301' | 'R302' | 'R401' | 'R402';

export const BOOKING_ROOMS: BookingRoom[] = ['R301', 'R302', 'R401', 'R402'];

export type Booking = {
  id: number;
  room: BookingRoom;
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
};

export const bookings: Booking[] = [
  {
    id: 1,
    room: 'R301',
    bookedBy: 'ธนกฤต วงศ์เรือง',
    date: '2026-11-30',
    startHour: 9,
    hours: 2,
  },
  {
    id: 2,
    room: 'R302',
    bookedBy: 'ปวีณา สุขเจริญ',
    date: '2026-11-30',
    startHour: 10,
    hours: 3,
  },
  {
    id: 3,
    room: 'R401',
    bookedBy: 'อนุชา พรหมมา',
    date: '2026-11-30',
    startHour: 13,
    hours: 2,
  },
  {
    id: 4,
    room: 'R402',
    bookedBy: 'สิรินทร์ ใจงาม',
    date: '2026-12-01',
    startHour: 8,
    hours: 2,
  },
  {
    id: 5,
    room: 'R301',
    bookedBy: 'กิตติพงษ์ จันทร์เพ็ญ',
    date: '2026-12-01',
    startHour: 14,
    hours: 3,
  },
  {
    id: 6,
    room: 'R302',
    bookedBy: 'นภัสสร พงษ์ไพศาล',
    date: '2026-12-02',
    startHour: 11,
    hours: 2,
  },
  {
    id: 7,
    room: 'R401',
    bookedBy: 'ธนกฤต วงศ์เรือง',
    date: '2026-12-02',
    startHour: 15,
    hours: 1,
  },
  {
    id: 8,
    room: 'R402',
    bookedBy: 'ปวีณา สุขเจริญ',
    date: '2026-12-03',
    startHour: 9,
    hours: 4,
  },
  {
    id: 9,
    room: 'R301',
    bookedBy: 'วรพล ตั้งตระกูล',
    date: '2026-12-03',
    startHour: 16,
    hours: 2,
  },
  {
    id: 10,
    room: 'R302',
    bookedBy: 'สิรินทร์ ใจงาม',
    date: '2026-12-04',
    startHour: 10,
    hours: 2,
  },
];
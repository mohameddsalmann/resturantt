export type OrderStatus = "Pending" | "Preparing" | "Completed";
export type OrderType = "Delivery" | "Pickup" | "Table";

export interface AdminOrder {
  id: string;
  customer: string;
  type: OrderType;
  total: number;
  items: number;
  status: OrderStatus;
  table?: number;
  time: string;
}

export const dummyOrders: AdminOrder[] = [
  { id: "KO-1042", customer: "Yara A.",   type: "Delivery", total: 680, items: 3, status: "Pending",   time: "2 min ago" },
  { id: "KO-1041", customer: "Table 06",  type: "Table",    total: 1260, items: 6, status: "Preparing", table: 6, time: "8 min ago" },
  { id: "KO-1040", customer: "Omar M.",   type: "Pickup",   total: 450, items: 2, status: "Preparing", time: "14 min ago" },
  { id: "KO-1039", customer: "Table 02",  type: "Table",    total: 920, items: 5, status: "Completed", table: 2, time: "32 min ago" },
  { id: "KO-1038", customer: "Layla H.",  type: "Delivery", total: 510, items: 2, status: "Completed", time: "48 min ago" },
  { id: "KO-1037", customer: "Table 11",  type: "Table",    total: 1740, items: 8, status: "Completed", table: 11, time: "1 hr ago" },
  { id: "KO-1036", customer: "Karim S.",  type: "Pickup",   total: 230, items: 1, status: "Completed", time: "1 hr ago" },
];

export interface AdminTable {
  id: number;
  seats: number;
  status: "Free" | "Occupied" | "Reserved";
}
export const dummyTables: AdminTable[] = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  seats: [2, 4, 4, 2, 6, 4, 2, 4, 6, 4, 8, 2][i],
  status: ([ "Free","Occupied","Free","Reserved","Occupied","Free","Occupied","Free","Reserved","Free","Occupied","Free"] as const)[i],
}));

export interface AdminBooking {
  id: string;
  name: string;
  date: string;
  time: string;
  people: number;
  deposit: number;
  status: "Confirmed" | "Pending" | "Cancelled";
}
export const dummyBookings: AdminBooking[] = [
  { id: "BK-204", name: "Hana Tarek",  date: "2026-04-24", time: "20:00", people: 4, deposit: 200, status: "Confirmed" },
  { id: "BK-203", name: "Mostafa A.",  date: "2026-04-25", time: "21:30", people: 6, deposit: 300, status: "Pending"   },
  { id: "BK-202", name: "Salma F.",    date: "2026-04-26", time: "19:00", people: 2, deposit: 100, status: "Confirmed" },
  { id: "BK-201", name: "Ali K.",      date: "2026-04-23", time: "22:00", people: 8, deposit: 400, status: "Cancelled" },
];

export const revenueWeek = [
  { day: "Mon", value: 4200 },
  { day: "Tue", value: 5100 },
  { day: "Wed", value: 4800 },
  { day: "Thu", value: 6900 },
  { day: "Fri", value: 9400 },
  { day: "Sat", value: 11200 },
  { day: "Sun", value: 8800 },
];

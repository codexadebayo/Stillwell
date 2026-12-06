// The prototype keeps these models and operations in memory. Replace this boundary
// with authenticated API calls when a backend is introduced.
export type Role = "guest" | "manager";
export type Room = {
  id: string;
  name: string;
  description: string;
  rate: number;
  inventory: number;
  capacity: number;
  image: string;
};
export type Booking = {
  id: string;
  roomId: string;
  guest: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  total: number;
  status: "Confirmed" | "Checked in" | "Checked out" | "Refunded";
};
export type Order = {
  id: string;
  kind: "Dining" | "Service";
  item: string;
  room: string;
  note: string;
  total: number;
  status: "New" | "In progress" | "Completed";
};
export type Review = {
  id: string;
  facility: string;
  rating: number;
  comment: string;
};
export type Expense = { id: string; description: string; amount: number };
export type DemoState = {
  rooms: Room[];
  bookings: Booking[];
  orders: Order[];
  reviews: Review[];
  expenses: Expense[];
};
export const rooms: Room[] = [
  {
    id: "haven",
    name: "The Haven Room",
    description:
      "A peaceful place to land, with everything you need and nothing you don’t.",
    rate: 240,
    inventory: 4,
    capacity: 2,
    image:
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "suite",
    name: "The Stillwell Suite",
    description:
      "A little more room to breathe, unwind, and make yourself at home.",
    rate: 420,
    inventory: 3,
    capacity: 3,
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "residence",
    name: "The Residence",
    description: "Generous living for a longer, slower kind of escape.",
    rate: 580,
    inventory: 2,
    capacity: 4,
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=80",
  },
];
export const menu = [
  {
    name: "Stillwell breakfast",
    description: "Seasonal fruit, pastries and coffee",
    price: 28,
  },
  {
    name: "Garden lunch",
    description: "Fresh greens, grains and herbs",
    price: 24,
  },
  {
    name: "Evening comfort",
    description: "A warm, seasonal supper",
    price: 36,
  },
];
export const facilities = [
  {
    name: "The Lounge",
    category: "Unwind",
    description:
      "A quiet corner for a good book or an even better conversation.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Wellness",
    category: "Restore",
    description: "Make space for stillness and a little time to yourself.",
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Dining",
    category: "Savour",
    description: "Slow meals, thoughtful flavours and good company.",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
  },
];
export const initialState = (): DemoState => ({
  rooms: rooms.map((r) => ({ ...r })),
  bookings: [],
  orders: [],
  reviews: [],
  expenses: [],
});
export const money = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(amount);
export const dateToday = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
export const nightsBetween = (a: string, b: string) =>
  (Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86400000;
export const availableRooms = (
  room: Room,
  bookings: Booking[],
  from: string,
  to: string,
) => {
  if (!from || !to || nightsBetween(from, to) < 1) return room.inventory;
  // Count concurrent reservations on each night, not all reservations that overlap the stay.
  let max = 0;
  for (
    let time = Date.parse(`${from}T00:00:00Z`);
    time < Date.parse(`${to}T00:00:00Z`);
    time += 86400000
  ) {
    const date = new Date(time).toISOString().slice(0, 10);
    max = Math.max(
      max,
      bookings.filter(
        (b) =>
          b.roomId === room.id &&
          b.status !== "Refunded" &&
          b.checkIn <= date &&
          b.checkOut > date,
      ).length,
    );
  }
  return Math.max(0, room.inventory - max);
};
export const uid = () => Math.random().toString(36).slice(2, 9).toUpperCase();

// Operations are kept behind a typed boundary so a server-backed service can
// replace these immutable in-memory updates when the prototype is integrated.
export interface DemoService {
  addBooking(state: DemoState, booking: Booking): DemoState;
  addOrder(state: DemoState, order: Order): DemoState;
  addReview(state: DemoState, review: Review): DemoState;
  addExpense(state: DemoState, expense: Expense): DemoState;
  updateRoom(
    state: DemoState,
    id: string,
    rate: number,
    inventory: number,
  ): DemoState;
  updateBooking(
    state: DemoState,
    id: string,
    status: Booking["status"],
  ): DemoState;
  updateOrder(state: DemoState, id: string, status: Order["status"]): DemoState;
}
export const demoService: DemoService = {
  addBooking: (s, booking) => ({ ...s, bookings: [...s.bookings, booking] }),
  addOrder: (s, order) => ({ ...s, orders: [...s.orders, order] }),
  addReview: (s, review) => ({ ...s, reviews: [...s.reviews, review] }),
  addExpense: (s, expense) => ({ ...s, expenses: [...s.expenses, expense] }),
  updateRoom: (s, id, rate, inventory) => ({
    ...s,
    rooms: s.rooms.map((room) =>
      room.id === id ? { ...room, rate, inventory } : room,
    ),
  }),
  updateBooking: (s, id, status) => ({
    ...s,
    bookings: s.bookings.map((booking) =>
      booking.id === id ? { ...booking, status } : booking,
    ),
  }),
  updateOrder: (s, id, status) => ({
    ...s,
    orders: s.orders.map((order) =>
      order.id === id ? { ...order, status } : order,
    ),
  }),
};

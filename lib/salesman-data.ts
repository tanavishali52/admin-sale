/** Salesman panel – same data as salesman-panel.html */

export function formatCurrency(amount: number) {
  return "Rs. " + amount.toLocaleString();
}

export const INITIAL_STATS = {
  todaySales: 45200,
  totalOrders: 28,
  pendingOrders: 5,
  totalCustomers: 142,
};

export const INITIAL_CUSTOMERS = [
  { id: 1, name: "Ahmed Khan", shopName: "Khan General Store", area: "Saddar", phone: "0300-1234567", status: "active" },
  { id: 2, name: "Fatima Ali", shopName: "Ali Mart", area: "Gulshan", phone: "0321-7654321", status: "active" },
  { id: 3, name: "Hassan Raza", shopName: "Raza Traders", area: "Clifton", phone: "0333-9876543", status: "inactive" },
  { id: 4, name: "Ayesha Siddiqui", shopName: "Siddiqui Store", area: "DHA", phone: "0345-1122334", status: "active" },
  { id: 5, name: "Bilal Ahmed", shopName: "Ahmed Super Store", area: "Nazimabad", phone: "0312-5566778", status: "active" },
];

export const INITIAL_PRODUCTS = [
  { id: 1, name: "Rice (50kg)", price: 4500, icon: "🌾" },
  { id: 2, name: "Flour (20kg)", price: 1800, icon: "🌾" },
  { id: 3, name: "Sugar (50kg)", price: 5200, icon: "🍬" },
  { id: 4, name: "Cooking Oil (5L)", price: 1250, icon: "🛢️" },
  { id: 5, name: "Tea (1kg)", price: 850, icon: "☕" },
  { id: 6, name: "Salt (1kg)", price: 45, icon: "🧂" },
  { id: 7, name: "Milk Powder (1kg)", price: 720, icon: "🥛" },
  { id: 8, name: "Lentils (5kg)", price: 650, icon: "🫘" },
];

export const INITIAL_ORDER_HISTORY = [
  { id: "ORD-001", customer: { name: "Ahmed Khan", shopName: "Khan General Store", area: "Saddar" }, items: [{ name: "Rice (50kg)", quantity: 2, price: 4500, icon: "🌾" }, { name: "Sugar (50kg)", quantity: 1, price: 5200, icon: "🍬" }], total: 14200, status: "approved", date: "2026-02-09", time: "10:30 AM" },
  { id: "ORD-002", customer: { name: "Fatima Ali", shopName: "Ali Mart", area: "Gulshan" }, items: [{ name: "Cooking Oil (5L)", quantity: 3, price: 1250, icon: "🛢️" }, { name: "Tea (1kg)", quantity: 2, price: 850, icon: "☕" }], total: 5450, status: "pending", date: "2026-02-10", time: "09:15 AM" },
  { id: "ORD-003", customer: { name: "Hassan Raza", shopName: "Raza Traders", area: "Clifton" }, items: [{ name: "Flour (20kg)", quantity: 5, price: 1800, icon: "🌾" }], total: 9000, status: "rejected", date: "2026-02-08", time: "02:45 PM" },
  { id: "ORD-004", customer: { name: "Ayesha Siddiqui", shopName: "Siddiqui Store", area: "DHA" }, items: [{ name: "Milk Powder (1kg)", quantity: 4, price: 720, icon: "🥛" }, { name: "Lentils (5kg)", quantity: 2, price: 650, icon: "🫘" }], total: 4180, status: "approved", date: "2026-02-07", time: "11:20 AM" },
];

export const INITIAL_PRODUCTS_STOCK = [
  { id: 1, name: "Rice (50kg)", price: 4500, stock: 150, lowStockThreshold: 20, icon: "🌾", image: null },
  { id: 2, name: "Flour (20kg)", price: 1800, stock: 8, lowStockThreshold: 15, icon: "🌾", image: null },
  { id: 3, name: "Sugar (50kg)", price: 5200, stock: 75, lowStockThreshold: 25, icon: "🍬", image: null },
  { id: 4, name: "Cooking Oil (5L)", price: 1250, stock: 200, lowStockThreshold: 30, icon: "🛢️", image: null },
  { id: 5, name: "Tea (1kg)", price: 850, stock: 12, lowStockThreshold: 20, icon: "☕", image: null },
  { id: 6, name: "Salt (1kg)", price: 45, stock: 0, lowStockThreshold: 50, icon: "🧂", image: null },
  { id: 7, name: "Milk Powder (1kg)", price: 720, stock: 45, lowStockThreshold: 15, icon: "🥛", image: null },
  { id: 8, name: "Lentils (5kg)", price: 650, stock: 90, lowStockThreshold: 20, icon: "🫘", image: null },
  { id: 9, name: "Wheat (25kg)", price: 2200, stock: 5, lowStockThreshold: 10, icon: "🌾", image: null },
  { id: 10, name: "Ghee (1kg)", price: 1500, stock: 60, lowStockThreshold: 15, icon: "🧈", image: null },
];

export const INITIAL_SHOPS = [
  { id: 1, name: "Khan General Store", owner: "Ahmed Khan", area: "Saddar", phone: "0300-1234567", status: "active" },
  { id: 2, name: "Ali Mart", owner: "Fatima Ali", area: "Gulshan", phone: "0321-7654321", status: "active" },
  { id: 3, name: "Raza Traders", owner: "Hassan Raza", area: "Clifton", phone: "0333-9876543", status: "inactive" },
  { id: 4, name: "Siddiqui Store", owner: "Ayesha Siddiqui", area: "DHA", phone: "0345-1122334", status: "active" },
  { id: 5, name: "Ahmed Super Store", owner: "Bilal Ahmed", area: "Nazimabad", phone: "0312-5566778", status: "active" },
];

export const SALES_REPORT = {
  daily: { labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], values: [12000, 18500, 15000, 22000, 19500, 25000, 21000] },
  weekly: { labels: ["Week 1", "Week 2", "Week 3", "Week 4"], values: [85000, 92000, 78000, 95000] },
  monthly: { labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"], values: [250000, 280000, 265000, 310000, 295000, 320000] },
};

/** Admin panel – same data as admin panel.html */

export function formatCurrency(amount: number) {
  return "₨ " + new Intl.NumberFormat("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(amount);
}

export function formatNumber(num: number) {
  return new Intl.NumberFormat("en-US").format(num);
}

export const INITIAL_NOTIFICATIONS = [
  { id: 1, title: "New Order Received", message: "Order #1006 from Hina Bashir", time: "5 min ago", type: "success" as const, read: false },
  { id: 2, title: "Low Stock Alert", message: "Premium Laptop Pro is running low", time: "15 min ago", type: "warning" as const, read: false },
  { id: 3, title: "Payment Received", message: "PKR 45,000 received from Ahmed Khan", time: "1 hour ago", type: "success" as const, read: false },
  { id: 4, title: "Order Cancelled", message: "Order #1005 has been cancelled", time: "2 hours ago", type: "info" as const, read: true },
  { id: 5, title: "New Salesman Added", message: "Ayesha Raza joined the team", time: "1 day ago", type: "info" as const, read: true },
];

export const INITIAL_DASHBOARD_STATS = {
  totalSales: 1245850,
  totalOrders: 3456,
  productsSold: 12340,
  pendingOrders: 234,
  cancelledOrders: 89,
  netProfit: 456700,
};

export type SalesmanStatus = "active" | "inactive" | "blocked";
export type Salesman = { id: number; name: string; email: string; phone: string; username: string; password: string; sales: number; orders: number; commission: number; status: SalesmanStatus; joinDate: string };
export const INITIAL_SALESMEN: Salesman[] = [
  { id: 1, name: "Ahmed Khan", email: "ahmed@sales.com", phone: "+92-300-1234567", username: "ahmed", password: "pass", sales: 245000, orders: 156, commission: 12250, status: "active", joinDate: "2024-01-15" },
  { id: 2, name: "Fatima Ali", email: "fatima@sales.com", phone: "+92-301-2345678", username: "fatima", password: "pass", sales: 189000, orders: 124, commission: 9450, status: "active", joinDate: "2024-02-20" },
  { id: 3, name: "Hassan Malik", email: "hassan@sales.com", phone: "+92-302-3456789", username: "hassan", password: "pass", sales: 312000, orders: 198, commission: 15600, status: "active", joinDate: "2023-11-10" },
  { id: 4, name: "Ayesha Raza", email: "ayesha@sales.com", phone: "+92-303-4567890", username: "ayesha", password: "pass", sales: 156000, orders: 89, commission: 7800, status: "active", joinDate: "2024-03-05" },
  { id: 5, name: "Usman Tariq", email: "usman@sales.com", phone: "+92-304-5678901", username: "usman", password: "pass", sales: 98000, orders: 67, commission: 4900, status: "inactive", joinDate: "2023-12-01" },
];

export const INITIAL_TOP_PRODUCTS = [
  { id: 1, name: "Premium Laptop Pro", sales: 145, revenue: 217500, stock: 45 },
  { id: 2, name: "Wireless Headphones X", sales: 289, revenue: 86700, stock: 120 },
  { id: 3, name: "Smart Watch Ultra", sales: 178, revenue: 71200, stock: 89 },
  { id: 4, name: "Gaming Console Plus", sales: 234, revenue: 140400, stock: 56 },
  { id: 5, name: "Tablet Air 2024", sales: 167, revenue: 100200, stock: 78 },
];

export const INITIAL_ACTIVITY_HISTORY = [
  { id: 1, type: "sale", user: "Ahmed Khan", action: "Created new sale", details: "Order #1234 - Premium Laptop Pro", amount: 45000, timestamp: "2025-02-09 10:30 AM", status: "completed" },
  { id: 2, type: "order", user: "Fatima Ali", action: "Order delivered", details: "Order #1233 delivered to Hina Bashir", amount: 12500, timestamp: "2025-02-09 09:15 AM", status: "delivered" },
  { id: 3, type: "product", user: "Admin", action: "Updated product stock", details: "Wireless Headphones X - Added 50 units", amount: null, timestamp: "2025-02-09 08:45 AM", status: "updated" },
  { id: 4, type: "payment", user: "Hassan Malik", action: "Payment received", details: "Payment for Order #1232", amount: 23000, timestamp: "2025-02-08 04:20 PM", status: "completed" },
  { id: 5, type: "customer", user: "System", action: "New customer registered", details: "Ali Raza registered", amount: null, timestamp: "2025-02-08 03:10 PM", status: "completed" },
  { id: 6, type: "order", user: "Ayesha Raza", action: "Order cancelled", details: "Order #1231 cancelled by customer", amount: -15000, timestamp: "2025-02-08 02:30 PM", status: "cancelled" },
  { id: 7, type: "sale", user: "Usman Tariq", action: "New sale recorded", details: "Order #1230 - Smart Watch Ultra", amount: 28000, timestamp: "2025-02-08 01:15 PM", status: "pending" },
  { id: 8, type: "product", user: "Admin", action: "Added new product", details: "Gaming Mouse RGB Pro", amount: null, timestamp: "2025-02-08 11:45 AM", status: "completed" },
  { id: 9, type: "payment", user: "Ahmed Khan", action: "Invoice generated", details: "Invoice #INV-1045 created", amount: 34500, timestamp: "2025-02-07 05:30 PM", status: "completed" },
  { id: 10, type: "order", user: "Hassan Malik", action: "Order confirmed", details: "Order #1229 confirmed and processing", amount: 56000, timestamp: "2025-02-07 03:45 PM", status: "processing" },
  { id: 11, type: "sale", user: "Fatima Ali", action: "Sale completed", details: "Order #1228 - Tablet Air 2024", amount: 42000, timestamp: "2025-02-07 02:20 PM", status: "completed" },
  { id: 12, type: "customer", user: "System", action: "Customer updated profile", details: "Zara Khan updated contact info", amount: null, timestamp: "2025-02-07 01:10 PM", status: "completed" },
  { id: 13, type: "product", user: "Admin", action: "Stock alert triggered", details: "Premium Laptop Pro - Low stock warning", amount: null, timestamp: "2025-02-07 12:30 PM", status: "warning" },
  { id: 14, type: "order", user: "Ayesha Raza", action: "Order shipped", details: "Order #1227 shipped via TCS", amount: 18500, timestamp: "2025-02-06 04:50 PM", status: "shipped" },
  { id: 15, type: "payment", user: "System", action: "Payment failed", details: "Payment for Order #1226 declined", amount: -12000, timestamp: "2025-02-06 03:15 PM", status: "failed" },
];

export const INITIAL_LOW_STOCK_ITEMS = [
  { id: 1, name: "Premium Laptop Pro", stock: 5, minStock: 20, category: "Electronics" },
  { id: 2, name: "USB-C Cable Premium", stock: 8, minStock: 50, category: "Accessories" },
  { id: 3, name: "Phone Case Luxury", stock: 12, minStock: 30, category: "Accessories" },
  { id: 4, name: "Bluetooth Speaker Mini", stock: 3, minStock: 15, category: "Audio" },
  { id: 5, name: "Laptop Bag Professional", stock: 7, minStock: 25, category: "Accessories" },
];

export const INITIAL_PRODUCTS = [
  { id: 1, name: "Premium Laptop Pro", category: "Electronics", price: 1500, costPrice: 1200, stock: 45, barcode: "LAP001", image: "https://via.placeholder.com/100", status: "active" },
  { id: 2, name: "Wireless Headphones X", category: "Audio", price: 300, costPrice: 200, stock: 120, barcode: "AUD002", image: "https://via.placeholder.com/100", status: "active" },
  { id: 3, name: "Smart Watch Ultra", category: "Wearables", price: 400, costPrice: 280, stock: 89, barcode: "WEA003", image: "https://via.placeholder.com/100", status: "active" },
  { id: 4, name: "Gaming Console Plus", category: "Gaming", price: 600, costPrice: 450, stock: 56, barcode: "GAM004", image: "https://via.placeholder.com/100", status: "active" },
  { id: 5, name: "Tablet Air 2024", category: "Electronics", price: 600, costPrice: 480, stock: 78, barcode: "TAB005", image: "https://via.placeholder.com/100", status: "active" },
  { id: 6, name: "USB-C Cable Premium", category: "Accessories", price: 25, costPrice: 15, stock: 8, barcode: "ACC006", image: "https://via.placeholder.com/100", status: "active" },
  { id: 7, name: "Phone Case Luxury", category: "Accessories", price: 35, costPrice: 20, stock: 12, barcode: "ACC007", image: "https://via.placeholder.com/100", status: "active" },
  { id: 8, name: "Bluetooth Speaker Mini", category: "Audio", price: 150, costPrice: 100, stock: 3, barcode: "AUD008", image: "https://via.placeholder.com/100", status: "low-stock" },
];

export const INITIAL_CATEGORIES = ["Electronics", "Audio", "Wearables", "Gaming", "Accessories", "Mobile Phones", "Computers"];

export const INITIAL_SHOPS = [
  { id: 1, shopName: "Hassan Electronics Store", ownerName: "Ali Hassan", cnic: "42101-1234567-1", phone: "+92 300 1234567", address: "Main Market, Mall Road", city: "Lahore", status: "active" as const, createdDate: "2024-01-15" },
  { id: 2, shopName: "Ahmed Mobile Shop", ownerName: "Sara Ahmed", cnic: "42101-2345678-2", phone: "+92 301 2345678", address: "Liberty Market, Gulberg", city: "Lahore", status: "active" as const, createdDate: "2024-01-20" },
  { id: 3, shopName: "Khan Electronics Hub", ownerName: "Bilal Khan", cnic: "42101-3456789-3", phone: "+92 302 3456789", address: "Anarkali Bazaar", city: "Lahore", status: "active" as const, createdDate: "2024-02-01" },
  { id: 4, shopName: "Malik Tech Store", ownerName: "Zainab Malik", cnic: "42101-4567890-4", phone: "+92 303 4567890", address: "Johar Town Plaza", city: "Lahore", status: "blocked" as const, createdDate: "2024-01-10" },
];

export const INITIAL_TRANSACTIONS = [
  { id: 1, type: "revenue", description: "Order #1001", amount: 950, paymentMethod: "cash", date: "2024-02-07", category: "sales" },
  { id: 2, type: "revenue", description: "Order #1002", amount: 1550, paymentMethod: "online", date: "2024-02-07", category: "sales" },
  { id: 3, type: "expense", description: "Office Rent", amount: 500, paymentMethod: "cash", date: "2024-02-05", category: "rent" },
  { id: 4, type: "expense", description: "Fuel Expenses", amount: 200, paymentMethod: "cash", date: "2024-02-06", category: "fuel" },
  { id: 5, type: "expense", description: "Staff Salaries", amount: 3000, paymentMethod: "online", date: "2024-02-01", category: "salary" },
  { id: 6, type: "revenue", description: "Order #1003", amount: 1070, paymentMethod: "credit", date: "2024-02-06", category: "sales" },
  { id: 7, type: "revenue", description: "Order #1004", amount: 450, paymentMethod: "ledger", date: "2024-02-05", category: "sales" },
];

export const INITIAL_ORDERS = [
  { id: 1001, customer: "Ali Hassan", customerShop: "Hassan Electronics Store", salesman: "Ahmed Khan", orderItems: [{ productName: "Smart Watch Pro", quantity: 2, price: 400 }, { productName: "Wireless Earbuds", quantity: 1, price: 150 }], total: 950, discount: 0, tax: 0, status: "pending" as const, date: "2024-02-07", time: "10:30 AM", payment: "unpaid" as const },
  { id: 1002, customer: "Sara Ahmed", customerShop: "Ahmed Mobile Shop", salesman: "Fatima Ali", orderItems: [{ productName: "Gaming Laptop", quantity: 1, price: 1500 }, { productName: "USB-C Cable Premium", quantity: 2, price: 25 }], total: 1550, discount: 0, tax: 0, status: "approved" as const, date: "2024-02-07", time: "11:15 AM", payment: "paid" as const },
  { id: 1003, customer: "Bilal Khan", customerShop: "Khan Electronics Hub", salesman: "Hassan Malik", orderItems: [{ productName: "Tablet Air 2024", quantity: 1, price: 600 }, { productName: "Bluetooth Speaker Mini", quantity: 3, price: 150 }, { productName: "Phone Case Luxury", quantity: 2, price: 35 }], total: 1070, discount: 0, tax: 0, status: "dispatched" as const, date: "2024-02-06", time: "02:45 PM", payment: "paid" as const },
  { id: 1004, customer: "Zainab Malik", customerShop: "Malik Tech Store", salesman: "Ayesha Raza", orderItems: [{ productName: "Wireless Earbuds", quantity: 3, price: 150 }], total: 450, discount: 0, tax: 0, status: "completed" as const, date: "2024-02-05", time: "09:20 AM", payment: "paid" as const },
  { id: 1005, customer: "Usman Tariq", customerShop: "Tariq Mobile Center", salesman: "Ahmed Khan", orderItems: [{ productName: "Gaming Laptop", quantity: 1, price: 1500 }, { productName: "USB-C Cable Premium", quantity: 4, price: 25 }], total: 1600, discount: 0, tax: 0, status: "cancelled" as const, date: "2024-02-05", time: "03:00 PM", payment: "refunded" as const },
  { id: 1006, customer: "Hina Bashir", customerShop: "Bashir Electronics", salesman: "Fatima Ali", orderItems: [{ productName: "Smart Watch Pro", quantity: 2, price: 400 }], total: 800, discount: 0, tax: 0, status: "pending" as const, date: "2024-02-07", time: "01:30 PM", payment: "unpaid" as const },
];

export const INITIAL_SALES_CHART_DATA = [
  { month: "Jan", sales: 85000, orders: 245 },
  { month: "Feb", sales: 92000, orders: 278 },
  { month: "Mar", sales: 78000, orders: 212 },
  { month: "Apr", sales: 105000, orders: 312 },
  { month: "May", sales: 118000, orders: 356 },
  { month: "Jun", sales: 125000, orders: 389 },
  { month: "Jul", sales: 132000, orders: 401 },
  { month: "Aug", sales: 128000, orders: 378 },
  { month: "Sep", sales: 145000, orders: 423 },
  { month: "Oct", sales: 156000, orders: 467 },
  { month: "Nov", sales: 142000, orders: 412 },
  { month: "Dec", sales: 139000, orders: 383 },
];

export const DEFAULT_SHOP_PROFILE = {
  shopName: "Smart Sales",
  ownerName: "Muhammad Ali",
  logo: "",
  address: "Shop #123, Main Market, Lahore",
  phone: "+92-300-0000000",
  email: "info@smartsales.com",
};

export const DEFAULT_SETTINGS = {
  navTitle: "Smart Sales",
  navLogo: "🏢",
  navLogoImage: null as string | null,
  companyName: "Smart Sales Corporation",
  ownerName: "Muhammad Ahmed",
  shopAddress: "Main Street, Business District, Lahore, Pakistan",
  shopPhone: "+92 300 1234567",
  shopEmail: "info@smartsales.com",
  developerName: "ProDev Solutions",
  developerCredit: "Developed by ProDev Solutions",
  invoicePrefix: "INV",
  invoiceFooter: "Thank you for your business!",
  invoiceTerms: "Payment due within 30 days.",
  invoiceBankDetails: "Bank: HBL | Account: 1234567890",
  invoiceTheme: "modern",
  invoicePrimaryColor: "#2563eb",
  invoiceSecondaryColor: "#10b981",
  invoiceHeaderBg: "#0f172a",
  invoiceHeaderStyle: "gradient",
  invoiceLayoutStyle: "modern",
  invoiceFontFamily: "Outfit",
  invoiceShowLogo: true,
  invoiceShowTax: true,
  invoiceShowDiscount: true,
  invoiceShowNotes: true,
  invoiceShowDeveloper: true,
  taxRate: 17,
  defaultDiscount: 0,
  currency: "PKR",
};

"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { paths } from "@/path";
import {
  formatCurrency,
  formatNumber,
  INITIAL_NOTIFICATIONS,
  INITIAL_DASHBOARD_STATS,
  INITIAL_SALESMEN,
  INITIAL_TOP_PRODUCTS,
  INITIAL_ACTIVITY_HISTORY,
  INITIAL_LOW_STOCK_ITEMS,
  INITIAL_PRODUCTS,
  INITIAL_CATEGORIES,
  INITIAL_SHOPS,
  INITIAL_TRANSACTIONS,
  INITIAL_ORDERS,
  INITIAL_SALES_CHART_DATA,
  DEFAULT_SHOP_PROFILE,
  DEFAULT_SETTINGS,
} from "@/lib/admin-data";

const ADMIN_NAV_ITEMS = [
  { id: "dashboard", icon: "fa-home", label: "Dashboard", section: "Overview" },
  { id: "analytics", icon: "fa-chart-bar", label: "Analytics", section: "Overview" },
  { id: "products", icon: "fa-box", label: "Product Management", section: "Management" },
  { id: "orders", icon: "fa-shopping-cart", label: "Order Management", section: "Management" },
  { id: "shops", icon: "fa-store", label: "Shops Management", section: "Management" },
  { id: "salesman", icon: "fa-user-tie", label: "Salesman Management", section: "Management" },
  { id: "invoice", icon: "fa-file-invoice-dollar", label: "Invoice System", section: "Finance" },
  { id: "accounts", icon: "fa-wallet", label: "Accounts & Finance", section: "Finance" },
  { id: "reports", icon: "fa-chart-pie", label: "Reports", section: "Finance" },
  { id: "history", icon: "fa-history", label: "Activity History", section: "System" },
  { id: "settings", icon: "fa-cog", label: "System Settings", section: "System" },
];
const ADMIN_SECTION_IDS = new Set(ADMIN_NAV_ITEMS.map((n) => n.id));

type OrderItem = { productName: string; quantity: number; price: number };
type Order = {
  id: number;
  customer: string;
  customerShop: string;
  salesman: string;
  orderItems: OrderItem[];
  total: number;
  discount: number;
  tax: number;
  status: string;
  date: string;
  time: string;
  payment: string;
};

export function AdminPanel() {
  const pathname = usePathname();
  const router = useRouter();
  const sectionFromUrl = pathname?.replace(new RegExp(`^${paths.admin.base}/?`), "").split("/")[0] || "";
  const activeNav = ADMIN_SECTION_IDS.has(sectionFromUrl) ? sectionFromUrl : "dashboard";

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [currentUser, setCurrentUser] = useState<{ name: string; email: string; phone?: string } | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileSettings, setShowProfileSettings] = useState(false);
  const [analyticsPeriod, setAnalyticsPeriod] = useState<"daily" | "weekly" | "monthly">("monthly");

  const [shopProfile, setShopProfile] = useState(() => {
    if (typeof window === "undefined") return DEFAULT_SHOP_PROFILE;
    const saved = localStorage.getItem("shopProfile");
    return saved ? JSON.parse(saved) : DEFAULT_SHOP_PROFILE;
  });
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [dashboardStats, setDashboardStats] = useState(INITIAL_DASHBOARD_STATS);
  const [salesmen, setSalesmen] = useState(INITIAL_SALESMEN);
  const [topProducts] = useState(INITIAL_TOP_PRODUCTS);
  const [activityHistory] = useState(INITIAL_ACTIVITY_HISTORY);
  const [historyFilter, setHistoryFilter] = useState("all");
  const [historySearch, setHistorySearch] = useState("");
  const [lowStockItems] = useState(INITIAL_LOW_STOCK_ITEMS);
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [categories] = useState(INITIAL_CATEGORIES);
  const [shops, setShops] = useState(INITIAL_SHOPS);
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [salesChartData] = useState(INITIAL_SALES_CHART_DATA);

  const [showAddSalesman, setShowAddSalesman] = useState(false);
  const [editingSalesman, setEditingSalesman] = useState<typeof INITIAL_SALESMEN[0] | null>(null);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [editingProduct, setEditingProduct] = useState<typeof INITIAL_PRODUCTS[0] | null>(null);
  const [showAddShop, setShowAddShop] = useState(false);
  const [editingShop, setEditingShop] = useState<typeof INITIAL_SHOPS[0] | null>(null);
  const [showAddTransaction, setShowAddTransaction] = useState(false);
  const [selectedTransactionType, setSelectedTransactionType] = useState("all");
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("all");
  const [selectedOrderStatus, setSelectedOrderStatus] = useState("all");
  const [productSearch, setProductSearch] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showOrderDetails, setShowOrderDetails] = useState(false);
  const [showSettings, setShowSettings] = useState<string | false>(false);

  const [settings, setSettings] = useState(() => ({
    ...DEFAULT_SETTINGS,
    navTitle: "Smart Sales",
    navLogo: "🏢",
    navLogoImage: null as string | null,
  }));
  const productImageInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = localStorage.getItem("sales_admin_auth");
    const savedUser = localStorage.getItem("sales_admin_user");
    const savedTheme = localStorage.getItem("sales_admin_theme") as "dark" | "light" | null;
    if (saved === "1") setIsAuthenticated(true);
    if (savedUser) {
      try {
        setCurrentUser(JSON.parse(savedUser));
      } catch {
        setCurrentUser({ name: "Admin", email: "admin@smartsales.com", phone: "+92-300-0000000" });
      }
    }
    if (savedTheme === "light" || savedTheme === "dark") {
      setTheme(savedTheme);
      document.documentElement.setAttribute("data-theme", savedTheme);
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    if (typeof window !== "undefined") localStorage.setItem("sales_admin_theme", theme);
  }, [theme]);

  useEffect(() => {
    if (currentUser && typeof window !== "undefined") {
      localStorage.setItem("sales_admin_user", JSON.stringify(currentUser));
    }
  }, [currentUser]);

  useEffect(() => {
    if (typeof window !== "undefined") localStorage.setItem("shopProfile", JSON.stringify(shopProfile));
  }, [shopProfile]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (showNotifications && !target.closest(".notification-panel") && !target.closest(".topbar-btn")) setShowNotifications(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showNotifications]);

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const email = (form.querySelector('input[name="email"]') as HTMLInputElement)?.value;
    const password = (form.querySelector('input[name="password"]') as HTMLInputElement)?.value;
    if (!email || !password) return;
    setCurrentUser({ name: "Admin", email });
    setIsAuthenticated(true);
    if (typeof window !== "undefined") {
      localStorage.setItem("sales_admin_auth", "1");
      localStorage.setItem("sales_admin_user", JSON.stringify({ name: "Admin", email }));
    }
  };

  const handleRegister = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.querySelector('input[name="name"]') as HTMLInputElement)?.value;
    const email = (form.querySelector('input[name="email"]') as HTMLInputElement)?.value;
    const password = (form.querySelector('input[name="password"]') as HTMLInputElement)?.value;
    if (!name || !email || !password) return;
    setCurrentUser({ name, email });
    setIsAuthenticated(true);
    if (typeof window !== "undefined") {
      localStorage.setItem("sales_admin_auth", "1");
      localStorage.setItem("sales_admin_user", JSON.stringify({ name, email }));
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    router.push(paths.admin.dashboard);
    if (typeof window !== "undefined") {
      localStorage.removeItem("sales_admin_auth");
      localStorage.removeItem("sales_admin_user");
    }
  };

  const toggleSidebar = () => setSidebarOpen((o) => !o);
  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    if (typeof window !== "undefined") localStorage.setItem("theme", newTheme);
  };

  const handleSaveSalesman = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const get = (name: string) => (form.querySelector(`[name="${name}"]`) as HTMLInputElement)?.value;
    const data = { name: get("name"), email: get("email"), phone: get("phone"), username: get("username"), password: get("password") || "" };
    if (editingSalesman) {
      setSalesmen(salesmen.map((s) => (s.id === editingSalesman.id ? { ...s, ...data, password: data.password || s.password } : s)));
    } else {
      setSalesmen([...salesmen, { id: salesmen.length + 1, ...data, sales: 0, orders: 0, commission: 0, status: "active" as const, joinDate: new Date().toISOString().split("T")[0] }]);
    }
    setShowAddSalesman(false);
    setEditingSalesman(null);
  };
  const handleEditSalesman = (s: typeof salesmen[0]) => { setEditingSalesman(s); setShowAddSalesman(true); };
  const handleDeleteSalesman = (id: number) => { if (typeof window !== "undefined" && window.confirm("Are you sure you want to delete this salesman?")) setSalesmen(salesmen.filter((s) => s.id !== id)); };
  const handleToggleSalesmanStatus = (id: number) => setSalesmen(salesmen.map((s) => (s.id === id ? { ...s, status: s.status === "active" ? "blocked" : "active" } : s)));

  const handleViewOrderDetails = (order: Order) => { setSelectedOrder(order); setShowOrderDetails(true); };
  const handleApproveOrder = (orderId: number) => {
    const order = orders.find((o) => o.id === orderId);
    if (!order) return;
    const updatedProducts = [...products];
    order.orderItems.forEach((item) => {
      const idx = updatedProducts.findIndex((p) => p.name === item.productName);
      if (idx !== -1) updatedProducts[idx].stock -= item.quantity;
    });
    setProducts(updatedProducts);
    setOrders(orders.map((o) => (o.id === orderId ? { ...o, status: "approved", payment: "paid" } : o)));
    if (typeof window !== "undefined") window.alert("Order approved successfully! Stock updated.");
    setShowOrderDetails(false);
  };
  const handleRejectOrder = (orderId: number) => {
    if (typeof window !== "undefined" && window.confirm("Are you sure you want to reject this order?")) {
      setOrders(orders.map((o) => (o.id === orderId ? { ...o, status: "cancelled" as const, payment: "refunded" as const } : o)) as typeof orders);
      window.alert("Order rejected and cancelled.");
      setShowOrderDetails(false);
    }
  };
  const handleChangeOrderStatus = (orderId: number, newStatus: (typeof orders)[0]["status"]) => setOrders(orders.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o)) as typeof orders);

  const handleSaveShop = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const get = (name: string) => (form.querySelector(`[name="${name}"]`) as HTMLInputElement)?.value;
    const data = { shopName: get("shopName"), ownerName: get("ownerName"), cnic: get("cnic"), phone: get("phone"), address: get("address"), city: get("city") || "" };
    if (editingShop) {
      setShops(shops.map((s) => (s.id === editingShop.id ? { ...s, ...data } : s)));
    } else {
      setShops([...shops, { id: shops.length + 1, ...data, status: "active", createdDate: new Date().toISOString().split("T")[0] } as typeof shops[0]]);
    }
    setShowAddShop(false);
    setEditingShop(null);
  };
  const handleEditShop = (s: typeof shops[0]) => { setEditingShop(s); setShowAddShop(true); };
  const handleDeleteShop = (id: number) => { if (typeof window !== "undefined" && window.confirm("Are you sure you want to delete this shop?")) setShops(shops.filter((s) => s.id !== id)); };
  const handleToggleShopStatus = (id: number) => setShops(shops.map((s) => (s.id === id ? { ...s, status: s.status === "active" ? "blocked" : "active" } : s)));

  const handleAddTransaction = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const get = (name: string) => (form.querySelector(`[name="${name}"]`) as HTMLInputElement)?.value;
    setTransactions([...transactions, { id: transactions.length + 1, type: get("type"), description: get("description"), amount: parseFloat(get("amount")), paymentMethod: get("paymentMethod"), date: get("date"), category: get("category") }]);
    setShowAddTransaction(false);
  };
  const handleDeleteTransaction = (id: number) => { if (typeof window !== "undefined" && window.confirm("Are you sure you want to delete this transaction?")) setTransactions(transactions.filter((t) => t.id !== id)); };

  const handleSaveSettings = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const get = (name: string) => (form.querySelector(`[name="${name}"]`) as HTMLInputElement)?.value;
    setSettings((prev) => ({ ...prev, navTitle: get("navTitle") || prev.navTitle, navLogo: get("navLogo") || prev.navLogo, currency: get("currency") || prev.currency, invoicePrefix: get("invoicePrefix") || prev.invoicePrefix, invoiceFooter: get("invoiceFooter") || prev.invoiceFooter }));
    if (typeof window !== "undefined") window.alert("Settings saved successfully!");
    setShowSettings(false);
  };
  const handleBackupData = () => {
    const data = { products, orders, salesmen, shops, transactions, settings };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `smart-sales-backup-${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    if (typeof window !== "undefined") window.alert("Database backup downloaded successfully!");
  };
  const handleRestoreData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target?.result as string);
        if (typeof window !== "undefined" && window.confirm("Are you sure you want to restore this backup? Current data will be replaced.")) {
          if (data.products) setProducts(data.products);
          if (data.orders) setOrders(data.orders);
          if (data.salesmen) setSalesmen(data.salesmen);
          if (data.shops) setShops(data.shops);
          if (data.transactions) setTransactions(data.transactions);
          if (data.settings) setSettings(data.settings);
          window.alert("Database restored successfully!");
        }
      } catch {
        window.alert("Error restoring backup: Invalid file format");
      }
    };
    reader.readAsText(file);
  };

  const generateInvoice = (order: Order) => {
    const win = window.open("", "_blank");
    if (!win) return;
    const subtotal = order.total;
    const discountAmount = order.discount ? (subtotal * order.discount) / 100 : 0;
    const afterDiscount = subtotal - discountAmount;
    const taxAmount = order.tax ? (afterDiscount * order.tax) / 100 : 0;
    const grandTotal = afterDiscount + taxAmount;
    const html = `<!DOCTYPE html><html><head><title>Invoice #${order.id}</title><style>body{font-family:sans-serif;padding:40px;background:#f5f5f5}.c{max-width:800px;margin:0 auto;background:#fff;padding:40px}h1{font-size:24px}table{width:100%;border-collapse:collapse}th,td{padding:12px;text-align:left;border-bottom:1px solid #eee}.total{font-weight:700;font-size:18px}</style></head><body><div class="c"><h1>${shopProfile.shopName}</h1><p>Owner: ${shopProfile.ownerName}</p><p>${shopProfile.address}</p><p>Invoice #: INV${String(order.id).padStart(5, "0")}</p><p>Date: ${order.date}</p><h3>Bill To:</h3><p>${order.customer} - ${order.customerShop}</p><p>Salesman: ${order.salesman}</p><table><thead><tr><th>Product</th><th>Qty</th><th>Price</th><th>Total</th></tr></thead><tbody>${order.orderItems.map((item) => `<tr><td>${item.productName}</td><td>${item.quantity}</td><td>₨ ${item.price}</td><td>₨ ${item.quantity * item.price}</td></tr>`).join("")}</tbody><tfoot><tr><td colspan="3" class="total">Total</td><td class="total">₨ ${grandTotal.toFixed(2)}</td></tr></tfoot></table><p style="margin-top:30px">${typeof settings.invoiceFooter === "string" ? settings.invoiceFooter : "Thank you for your business!"}</p></div></body></html>`;
    win.document.write(html);
    win.document.close();
  };

  const handleSaveProduct = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const get = (name: string) => (form.querySelector(`[name="${name}"]`) as HTMLInputElement)?.value;
    const file = productImageInputRef.current?.files?.[0];
    const productData = {
      name: get("name"),
      category: get("category"),
      price: parseFloat(get("price")),
      stock: parseInt(get("stock"), 10),
      barcode: get("barcode"),
      image: editingProduct?.image || "https://via.placeholder.com/100",
      status: "active" as const,
      costPrice: editingProduct?.costPrice ?? 0,
    };
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const image = (ev.target?.result as string) || productData.image;
        if (editingProduct) setProducts(products.map((p) => (p.id === editingProduct.id ? { ...productData, id: p.id, image, costPrice: editingProduct.costPrice } : p)));
        else setProducts([...products, { ...productData, id: products.length + 1, image, costPrice: 0 } as typeof products[0]]);
        setShowAddProduct(false);
        setEditingProduct(null);
      };
      reader.readAsDataURL(file);
    } else {
      if (editingProduct) setProducts(products.map((p) => (p.id === editingProduct.id ? { ...productData, id: p.id, costPrice: editingProduct.costPrice } : p)));
      else setProducts([...products, { ...productData, id: products.length + 1, costPrice: 0 } as typeof products[0]]);
      setShowAddProduct(false);
      setEditingProduct(null);
    }
  };
  const handleDeleteProduct = (id: number) => { if (typeof window !== "undefined" && window.confirm("Are you sure you want to delete this product?")) setProducts(products.filter((p) => p.id !== id)); };
  const handleEditProduct = (p: typeof products[0]) => { setEditingProduct(p); setShowAddProduct(true); };

  const groupedNavItems = ADMIN_NAV_ITEMS.reduce<Record<string, typeof ADMIN_NAV_ITEMS>>((acc, item) => {
    const section = item.section;
    if (!acc[section]) acc[section] = [];
    acc[section].push(item);
    return acc;
  }, {});

  const getAnalyticsData = () => {
    const today = new Date().toISOString().split("T")[0];
    const weekStart = new Date();
    weekStart.setDate(weekStart.getDate() - 7);
    const weekStartStr = weekStart.toISOString().split("T")[0];
    if (analyticsPeriod === "daily") {
      const dailyOrders = orders.filter((o) => o.date === today && o.status !== "cancelled");
      const sales = dailyOrders.reduce((sum, o) => sum + o.total, 0);
      return { label: "Today", sales, orders: dailyOrders.length, pending: orders.filter((o) => o.date === today && o.status === "pending").length };
    }
    if (analyticsPeriod === "weekly") {
      const weeklyOrders = orders.filter((o) => o.date >= weekStartStr && o.status !== "cancelled");
      const sales = weeklyOrders.reduce((sum, o) => sum + o.total, 0);
      return { label: "This Week", sales, orders: weeklyOrders.length, pending: orders.filter((o) => o.date >= weekStartStr && o.status === "pending").length };
    }
    return { label: "This Month", sales: dashboardStats.totalSales, orders: dashboardStats.totalOrders, pending: dashboardStats.pendingOrders };
  };

  const renderContent = () => {
    const item = ADMIN_NAV_ITEMS.find((n) => n.id === activeNav);
    if (activeNav === "dashboard") {
      const analyticsData = getAnalyticsData();
      return (
        <>
          <div style={{ marginBottom: 25, display: "flex", gap: 10, flexWrap: "wrap" }}>
            {(["daily", "weekly", "monthly"] as const).map((p) => (
              <button key={p} type="button" className={`filter-btn ${analyticsPeriod === p ? "active" : ""}`} onClick={() => setAnalyticsPeriod(p)} style={{ padding: "10px 20px", borderRadius: 8, border: analyticsPeriod === p ? "2px solid var(--primary)" : "1px solid var(--border)", background: analyticsPeriod === p ? "var(--primary)" : "var(--dark-light)", color: analyticsPeriod === p ? "white" : "var(--text)", cursor: "pointer", fontWeight: 600, fontSize: 14 }}>
                <i className={`fas fa-calendar-${p === "daily" ? "day" : p === "weekly" ? "week" : "alt"}`} /> {p === "daily" ? "Daily" : p === "weekly" ? "Weekly" : "Monthly"}
              </button>
            ))}
          </div>
          <div className="stats-grid">
            <div className="stat-card"><div className="stat-header"><div className="stat-icon"><i className="fas fa-dollar-sign" /></div><div className="stat-trend up"><i className="fas fa-arrow-up" /><span>12.5%</span></div></div><div className="stat-body"><div className="stat-label">Total Sales</div><div className="stat-value">{formatCurrency(analyticsData.sales)}</div></div><div className="stat-footer"><i className="fas fa-calendar" /><span>{analyticsData.label}</span></div></div>
            <div className="stat-card success"><div className="stat-header"><div className="stat-icon"><i className="fas fa-shopping-cart" /></div><div className="stat-trend up"><i className="fas fa-arrow-up" /><span>8.3%</span></div></div><div className="stat-body"><div className="stat-label">Total Orders</div><div className="stat-value">{formatNumber(analyticsData.orders)}</div></div><div className="stat-footer"><i className="fas fa-calendar" /><span>{analyticsData.label}</span></div></div>
            <div className="stat-card info"><div className="stat-header"><div className="stat-icon"><i className="fas fa-box" /></div><div className="stat-trend up"><i className="fas fa-arrow-up" /><span>15.2%</span></div></div><div className="stat-body"><div className="stat-label">Products Sold</div><div className="stat-value">{formatNumber(dashboardStats.productsSold)}</div></div><div className="stat-footer"><i className="fas fa-calendar" /><span>This month</span></div></div>
            <div className="stat-card warning"><div className="stat-header"><div className="stat-icon"><i className="fas fa-clock" /></div><div className="stat-trend down"><i className="fas fa-arrow-down" /><span>3.1%</span></div></div><div className="stat-body"><div className="stat-label">Pending Orders</div><div className="stat-value">{formatNumber(analyticsData.pending)}</div></div><div className="stat-footer"><i className="fas fa-exclamation-circle" /><span>Needs attention</span></div></div>
            <div className="stat-card danger"><div className="stat-header"><div className="stat-icon"><i className="fas fa-times-circle" /></div><div className="stat-trend down"><i className="fas fa-arrow-down" /><span>2.4%</span></div></div><div className="stat-body"><div className="stat-label">Cancelled Orders</div><div className="stat-value">{formatNumber(dashboardStats.cancelledOrders)}</div></div><div className="stat-footer"><i className="fas fa-calendar" /><span>This month</span></div></div>
            <div className="stat-card success"><div className="stat-header"><div className="stat-icon"><i className="fas fa-chart-line" /></div><div className="stat-trend up"><i className="fas fa-arrow-up" /><span>18.7%</span></div></div><div className="stat-body"><div className="stat-label">Net Profit</div><div className="stat-value">{formatCurrency(dashboardStats.netProfit)}</div></div><div className="stat-footer"><i className="fas fa-calendar" /><span>This month</span></div></div>
          </div>
        </>
      );
    }
    if (activeNav === "analytics") {
      const maxSales = Math.max(...salesChartData.map((d) => d.sales));
      let revenue = 0, cost = 0;
      products.forEach((p) => { revenue += p.price * 30; cost += (p.costPrice || p.price * 0.8) * 30; });
      return (
        <>
          <div className="section-title"><h3><i className="fas fa-chart-line" /> Profit & Loss</h3><p>Financial overview</p></div>
          <div className="stats-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
            <div className="stat-card"><div className="stat-header"><div className="stat-icon"><i className="fas fa-dollar-sign" /></div></div><div className="stat-body"><div className="stat-label">Revenue</div><div className="stat-value" style={{ color: "var(--primary)" }}>{formatCurrency(revenue)}</div></div></div>
            <div className="stat-card"><div className="stat-header"><div className="stat-icon"><i className="fas fa-credit-card" /></div></div><div className="stat-body"><div className="stat-label">Cost</div><div className="stat-value" style={{ color: "var(--danger)" }}>{formatCurrency(cost)}</div></div></div>
            <div className="stat-card success"><div className="stat-header"><div className="stat-icon"><i className="fas fa-chart-line" /></div></div><div className="stat-body"><div className="stat-label">Net Profit</div><div className="stat-value">{formatCurrency(revenue - cost)}</div></div></div>
          </div>
          <div style={{ background: "var(--dark-light)", border: "1px solid var(--border)", borderRadius: 16, padding: 25, marginTop: 25 }}>
            <h4 style={{ marginBottom: 20, color: "var(--light)" }}><i className="fas fa-chart-bar" /> Sales</h4>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 200 }}>{salesChartData.map((d) => (<div key={d.month} style={{ flex: 1, background: "var(--primary)", borderRadius: "8px 8px 0 0", height: `${(d.sales / maxSales) * 100}%`, minHeight: 20 }} title={`${d.month}: ${formatCurrency(d.sales)}`} />))}</div>
            <div style={{ display: "flex", justifyContent: "space-around", marginTop: 10, fontSize: 12, color: "var(--text-dark)" }}>{salesChartData.map((d) => <span key={d.month}>{d.month}</span>)}</div>
          </div>
        </>
      );
    }
    if (activeNav === "products") {
      const filteredProducts = products.filter((p) => p.name.toLowerCase().includes(productSearch.toLowerCase()) || p.category.toLowerCase().includes(productSearch.toLowerCase()) || p.barcode.includes(productSearch));
      return (
        <>
          <div className="section-title"><h3><i className="fas fa-box" /> Product Management</h3><button type="button" className="add-btn" onClick={() => { setEditingProduct(null); setShowAddProduct(true); }}><i className="fas fa-plus" /> Add Product</button></div>
          <div style={{ marginBottom: 25 }}><div className="input-wrapper"><i className="fas fa-search" /><input type="text" placeholder="Search products..." value={productSearch} onChange={(e) => setProductSearch(e.target.value)} style={{ width: "100%", padding: "12px 40px", border: "1px solid var(--border)", borderRadius: 12, background: "var(--dark-light)", color: "var(--text)" }} /></div></div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>{filteredProducts.map((product) => (
            <div key={product.id} style={{ background: "var(--dark-light)", border: "1px solid var(--border)", borderRadius: 16, overflow: "hidden" }}>
              <div style={{ height: 120, background: "var(--dark-lighter)" }}><img src={product.image} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>
              <div style={{ padding: 16 }}><h4 style={{ color: "var(--light)", marginBottom: 8 }}>{product.name}</h4><p style={{ fontSize: 13, color: "var(--text-dark)", marginBottom: 12 }}>{product.category}</p><div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}><span style={{ color: "var(--text-dark)" }}>Price</span><span>{formatCurrency(product.price)}</span></div><div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}><span style={{ color: "var(--text-dark)" }}>Stock</span><span style={{ color: product.stock <= 10 ? "var(--danger)" : "var(--success)" }}>{product.stock}</span></div><div style={{ display: "flex", gap: 8 }}><button type="button" className="action-btn" onClick={() => handleEditProduct(product)}><i className="fas fa-edit" /></button><button type="button" className="action-btn danger" onClick={() => handleDeleteProduct(product.id)}><i className="fas fa-trash" /></button></div></div>
            </div>
          ))}</div>
          {showAddProduct && (
            <div className="modal-overlay" onClick={() => { setShowAddProduct(false); setEditingProduct(null); }}><div className="modal-content" onClick={(e) => e.stopPropagation()}><div className="modal-header"><h3>{editingProduct ? "Edit Product" : "Add Product"}</h3><button type="button" className="modal-close" onClick={() => { setShowAddProduct(false); setEditingProduct(null); }}><i className="fas fa-times" /></button></div><form onSubmit={handleSaveProduct}><div className="modal-body"><div className="form-group"><label>Name</label><div className="input-wrapper"><i className="fas fa-box" /><input type="text" name="name" defaultValue={editingProduct?.name} required /></div></div><div className="form-group"><label>Category</label><select name="category" defaultValue={editingProduct?.category} required style={{ width: "100%", padding: 14, background: "var(--dark-lighter)", border: "1px solid var(--border)", borderRadius: 12, color: "var(--text)" }}><option value="">Select</option>{categories.map((c) => <option key={c} value={c}>{c}</option>)}</select></div><div className="form-group"><label>Price</label><div className="input-wrapper"><i className="fas fa-dollar-sign" /><input type="number" name="price" step="0.01" defaultValue={editingProduct?.price} required /></div></div><div className="form-group"><label>Stock</label><div className="input-wrapper"><i className="fas fa-warehouse" /><input type="number" name="stock" defaultValue={editingProduct?.stock} required /></div></div><div className="form-group"><label>Barcode</label><div className="input-wrapper"><i className="fas fa-barcode" /><input type="text" name="barcode" defaultValue={editingProduct?.barcode} required /></div></div><div className="form-group"><label>Image (optional)</label><input type="file" ref={productImageInputRef} accept="image/*" style={{ padding: 8 }} /></div></div><div className="modal-footer"><button type="button" className="btn-secondary" onClick={() => { setShowAddProduct(false); setEditingProduct(null); }}>Cancel</button><button type="submit" className="btn"><i className="fas fa-save" /> Save</button></div></form></div></div>
          )}
        </>
      );
    }
    if (activeNav === "orders") {
      const filteredOrders = selectedOrderStatus === "all" ? orders : orders.filter((o) => o.status === selectedOrderStatus);
      const orderStats = { all: orders.length, pending: orders.filter((o) => o.status === "pending").length, approved: orders.filter((o) => o.status === "approved").length, dispatched: orders.filter((o) => o.status === "dispatched").length, completed: orders.filter((o) => o.status === "completed").length, cancelled: orders.filter((o) => o.status === "cancelled").length };
      return (
        <>
          <div className="section-title"><h3><i className="fas fa-shopping-cart" /> Order Management</h3></div>
          <div style={{ display: "flex", gap: 12, marginBottom: 25, flexWrap: "wrap" }}>{(["all", "pending", "approved", "dispatched", "completed", "cancelled"] as const).map((st) => (<button key={st} type="button" onClick={() => setSelectedOrderStatus(st)} style={{ padding: "12px 20px", borderRadius: 12, border: selectedOrderStatus === st ? "2px solid var(--primary)" : "1px solid var(--border)", background: selectedOrderStatus === st ? "var(--primary)" : "var(--dark-light)", color: selectedOrderStatus === st ? "white" : "var(--text)", cursor: "pointer" }}>{st.charAt(0).toUpperCase() + st.slice(1)} ({orderStats[st]})</button>))}</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>{filteredOrders.map((order) => (<div key={order.id} style={{ background: "var(--dark-light)", border: "1px solid var(--border)", borderRadius: 16, padding: 20 }}><div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}><span style={{ fontWeight: 700, color: "var(--primary)" }}>#{order.id}</span><span className={`status-badge ${order.status}`} style={{ padding: "4px 10px", borderRadius: 20, fontSize: 12 }}>{order.status}</span></div><div><strong>{order.customer}</strong> – {order.customerShop}</div><div style={{ fontSize: 14, color: "var(--text-dark)", marginBottom: 12 }}>Salesman: {order.salesman} • {order.date} {order.time}</div><div style={{ display: "flex", gap: 16, marginBottom: 12 }}><span><i className="fas fa-box" /> {order.orderItems.length} items</span><span>{formatCurrency(order.total)}</span><span>{order.payment}</span></div><div style={{ display: "flex", gap: 8 }}><button type="button" className="action-btn" onClick={() => handleViewOrderDetails(order)}><i className="fas fa-eye" /></button><button type="button" className="action-btn" onClick={() => generateInvoice(order)} style={{ background: "var(--primary)" }}><i className="fas fa-print" /></button>{order.status === "pending" && (<><button type="button" className="action-btn" style={{ background: "var(--success)" }} onClick={() => handleApproveOrder(order.id)}><i className="fas fa-check" /></button><button type="button" className="action-btn danger" onClick={() => handleRejectOrder(order.id)}><i className="fas fa-times" /></button></>)}{order.status === "approved" && <button type="button" className="action-btn" onClick={() => handleChangeOrderStatus(order.id, "dispatched")}><i className="fas fa-shipping-fast" /></button>}{order.status === "dispatched" && <button type="button" className="action-btn" style={{ background: "var(--success)" }} onClick={() => handleChangeOrderStatus(order.id, "completed")}><i className="fas fa-check-double" /></button>}</div></div>))}</div>
          {showOrderDetails && selectedOrder && (
            <div className="modal-overlay" onClick={() => setShowOrderDetails(false)}>
              <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 700 }}>
                <div className="modal-header"><h3>Order #{selectedOrder.id}</h3><button type="button" className="modal-close" onClick={() => setShowOrderDetails(false)}><i className="fas fa-times" /></button></div>
                <div className="modal-body">
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 15, marginBottom: 20 }}>
                    <div><div style={{ fontSize: 12, color: "var(--text-dark)" }}>Customer</div><div style={{ fontWeight: 600 }}>{selectedOrder.customer}</div></div>
                    <div><div style={{ fontSize: 12, color: "var(--text-dark)" }}>Shop</div><div style={{ fontWeight: 600 }}>{selectedOrder.customerShop}</div></div>
                    <div><div style={{ fontSize: 12, color: "var(--text-dark)" }}>Salesman</div><div style={{ fontWeight: 600 }}>{selectedOrder.salesman}</div></div>
                    <div><div style={{ fontSize: 12, color: "var(--text-dark)" }}>Status</div><span className={`status-badge ${selectedOrder.status}`}>{selectedOrder.status}</span></div>
                  </div>
                  <h4 style={{ marginBottom: 15 }}>Items</h4>
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead><tr style={{ background: "var(--dark-lighter)" }}><th style={{ padding: 12, textAlign: "left" }}>Product</th><th style={{ padding: 12, textAlign: "center" }}>Qty</th><th style={{ padding: 12, textAlign: "right" }}>Price</th><th style={{ padding: 12, textAlign: "right" }}>Total</th></tr></thead>
                    <tbody>{selectedOrder.orderItems.map((it, i) => (<tr key={i} style={{ borderBottom: "1px solid var(--border)" }}><td style={{ padding: 12 }}>{it.productName}</td><td style={{ padding: 12, textAlign: "center" }}>{it.quantity}</td><td style={{ padding: 12, textAlign: "right" }}>{formatCurrency(it.price)}</td><td style={{ padding: 12, textAlign: "right", fontWeight: 600 }}>{formatCurrency(it.quantity * it.price)}</td></tr>))}</tbody>
                    <tfoot><tr style={{ background: "var(--dark-lighter)" }}><td colSpan={3} style={{ padding: 12, textAlign: "right", fontWeight: 600 }}>Total</td><td style={{ padding: 12, textAlign: "right", fontWeight: 600 }}>{formatCurrency(selectedOrder.total)}</td></tr></tfoot>
                  </table>
                  {selectedOrder.status === "pending" && <div style={{ marginTop: 20, display: "flex", gap: 10 }}><button type="button" className="btn" style={{ flex: 1 }} onClick={() => handleApproveOrder(selectedOrder.id)}><i className="fas fa-check" /> Approve</button><button type="button" className="btn-secondary" style={{ flex: 1 }} onClick={() => handleRejectOrder(selectedOrder.id)}><i className="fas fa-times" /> Reject</button></div>}
                </div>
              </div>
            </div>
          )}
        </>
      );
    }
    if (activeNav === "shops") {
      return (
        <>
          <div className="section-title"><h3><i className="fas fa-store" /> Shops</h3><button type="button" className="add-btn" onClick={() => { setEditingShop(null); setShowAddShop(true); }}><i className="fas fa-plus" /> Add Shop</button></div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>{shops.map((shop) => (<div key={shop.id} style={{ background: "var(--dark-light)", border: "1px solid var(--border)", borderRadius: 16, padding: 20 }}><div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 12 }}><div style={{ width: 48, height: 48, borderRadius: "50%", background: "var(--primary)", display: "flex", alignItems: "center", justifyContent: "center", color: "white" }}><i className="fas fa-store" /></div><div style={{ flex: 1 }}><h4 style={{ color: "var(--light)" }}>{shop.shopName}</h4><p style={{ fontSize: 13, color: "var(--text-dark)" }}>{shop.ownerName} • {shop.phone}</p></div><span className={`status-badge ${shop.status}`} style={{ padding: "4px 10px", borderRadius: 20, fontSize: 12 }}>{shop.status}</span></div><div style={{ padding: 12, background: "var(--dark-lighter)", borderRadius: 8, fontSize: 13, marginBottom: 12 }}>CNIC: {shop.cnic}<br />{shop.address}, {shop.city}</div><div style={{ display: "flex", gap: 8 }}><button type="button" className="action-btn" onClick={() => handleToggleShopStatus(shop.id)}><i className={`fas ${shop.status === "active" ? "fa-ban" : "fa-check-circle"}`} /></button><button type="button" className="action-btn" onClick={() => handleEditShop(shop)}><i className="fas fa-edit" /></button><button type="button" className="action-btn danger" onClick={() => handleDeleteShop(shop.id)}><i className="fas fa-trash" /></button></div></div>))}</div>
          {showAddShop && (<div className="modal-overlay" onClick={() => { setShowAddShop(false); setEditingShop(null); }}><div className="modal-content" onClick={(e) => e.stopPropagation()}><div className="modal-header"><h3>{editingShop ? "Edit Shop" : "Add Shop"}</h3><button type="button" className="modal-close" onClick={() => { setShowAddShop(false); setEditingShop(null); }}><i className="fas fa-times" /></button></div><form onSubmit={handleSaveShop}><div className="modal-body"><div className="form-group"><label>Shop Name</label><div className="input-wrapper"><i className="fas fa-store" /><input type="text" name="shopName" defaultValue={editingShop?.shopName} required /></div></div><div className="form-group"><label>Owner</label><div className="input-wrapper"><i className="fas fa-user" /><input type="text" name="ownerName" defaultValue={editingShop?.ownerName} required /></div></div><div className="form-group"><label>CNIC</label><div className="input-wrapper"><i className="fas fa-id-card" /><input type="text" name="cnic" defaultValue={editingShop?.cnic} required /></div></div><div className="form-group"><label>Phone</label><div className="input-wrapper"><i className="fas fa-phone" /><input type="tel" name="phone" defaultValue={editingShop?.phone} required /></div></div><div className="form-group"><label>Address</label><div className="input-wrapper"><i className="fas fa-map-marker-alt" /><input type="text" name="address" defaultValue={editingShop?.address} required /></div></div><div className="form-group"><label>City</label><div className="input-wrapper"><i className="fas fa-city" /><input type="text" name="city" defaultValue={editingShop?.city} /></div></div></div><div className="modal-footer"><button type="button" className="btn-secondary" onClick={() => { setShowAddShop(false); setEditingShop(null); }}>Cancel</button><button type="submit" className="btn"><i className="fas fa-save" /> Save</button></div></form></div></div>
          )}
        </>
      );
    }
    if (activeNav === "salesman") {
      return (
        <>
          <div className="section-title"><h3><i className="fas fa-user-tie" /> Salesman</h3><button type="button" className="add-btn" onClick={() => { setEditingSalesman(null); setShowAddSalesman(true); }}><i className="fas fa-plus" /> Add Salesman</button></div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>{salesmen.map((sm) => (<div key={sm.id} style={{ background: "var(--dark-light)", border: "1px solid var(--border)", borderRadius: 16, padding: 20 }}><div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 12 }}><div style={{ width: 48, height: 48, borderRadius: "50%", background: "var(--primary)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700 }}>{sm.name.charAt(0)}</div><div style={{ flex: 1 }}><h4 style={{ color: "var(--light)" }}>{sm.name}</h4><p style={{ fontSize: 13, color: "var(--text-dark)" }}>{sm.email}</p><p style={{ fontSize: 12 }}>{sm.phone} • Joined: {sm.joinDate}</p></div><span className={`status-badge ${sm.status}`} style={{ padding: "4px 10px", borderRadius: 20, fontSize: 12 }}>{sm.status}</span></div><div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, marginBottom: 12, fontSize: 13 }}><div><span style={{ color: "var(--text-dark)" }}>Sales</span><div>{formatCurrency(sm.sales)}</div></div><div><span style={{ color: "var(--text-dark)" }}>Orders</span><div>{sm.orders}</div></div><div><span style={{ color: "var(--text-dark)" }}>Commission</span><div>{formatCurrency(sm.commission)}</div></div></div><div style={{ display: "flex", gap: 8 }}><button type="button" className="action-btn" style={{ background: sm.status === "active" ? "var(--success)" : undefined }} onClick={() => handleToggleSalesmanStatus(sm.id)}><i className={`fas ${sm.status === "active" ? "fa-ban" : "fa-check-circle"}`} /></button><button type="button" className="action-btn" onClick={() => handleEditSalesman(sm)}><i className="fas fa-edit" /></button><button type="button" className="action-btn danger" onClick={() => handleDeleteSalesman(sm.id)}><i className="fas fa-trash" /></button></div></div>))}</div>
          {showAddSalesman && (<div className="modal-overlay" onClick={() => { setShowAddSalesman(false); setEditingSalesman(null); }}><div className="modal-content" onClick={(e) => e.stopPropagation()}><div className="modal-header"><h3>{editingSalesman ? "Edit Salesman" : "Add Salesman"}</h3><button type="button" className="modal-close" onClick={() => { setShowAddSalesman(false); setEditingSalesman(null); }}><i className="fas fa-times" /></button></div><form onSubmit={handleSaveSalesman}><div className="modal-body"><div className="form-group"><label>Name</label><div className="input-wrapper"><i className="fas fa-user" /><input type="text" name="name" defaultValue={editingSalesman?.name} required /></div></div><div className="form-group"><label>Email</label><div className="input-wrapper"><i className="fas fa-envelope" /><input type="email" name="email" defaultValue={editingSalesman?.email} required /></div></div><div className="form-group"><label>Phone</label><div className="input-wrapper"><i className="fas fa-phone" /><input type="tel" name="phone" defaultValue={editingSalesman?.phone} required /></div></div><div className="form-group"><label>Username</label><div className="input-wrapper"><i className="fas fa-user-circle" /><input type="text" name="username" defaultValue={editingSalesman?.username} required /></div></div><div className="form-group"><label>Password</label><div className="input-wrapper"><i className="fas fa-lock" /><input type="password" name="password" placeholder={editingSalesman ? "Leave blank to keep" : "Set password"} /></div></div></div><div className="modal-footer"><button type="button" className="btn-secondary" onClick={() => { setShowAddSalesman(false); setEditingSalesman(null); }}>Cancel</button><button type="submit" className="btn"><i className="fas fa-save" /> Save</button></div></form></div></div>
          )}
        </>
      );
    }
    if (activeNav === "invoice") return (<div className="welcome-section"><i className="fas fa-file-invoice" style={{ fontSize: 80, color: "var(--primary)" }} /><h2>Invoice</h2><p>Go to <strong>Order Management</strong> and click Print on any order to generate an invoice.</p></div>);
    if (activeNav === "accounts") {
      const totalRevenue = transactions.filter((t) => t.type === "revenue").reduce((s, t) => s + t.amount, 0);
      const totalExpenses = transactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
      const netProfit = totalRevenue - totalExpenses;
      const filteredTx = transactions.filter((t) => (selectedTransactionType === "all" || t.type === selectedTransactionType) && (selectedPaymentMethod === "all" || t.paymentMethod === selectedPaymentMethod));
      return (
        <>
          <div className="section-title"><h3><i className="fas fa-wallet" /> Accounts</h3><button type="button" className="add-btn" onClick={() => setShowAddTransaction(true)}><i className="fas fa-plus" /> Add Transaction</button></div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 20, marginBottom: 25 }}><div style={{ background: "linear-gradient(135deg, #10b981, #059669)", padding: 20, borderRadius: 12, color: "white" }}><div style={{ fontSize: 24, fontWeight: 700 }}>{formatCurrency(totalRevenue)}</div><div style={{ fontSize: 14, opacity: 0.9 }}>Revenue</div></div><div style={{ background: "linear-gradient(135deg, #ef4444, #dc2626)", padding: 20, borderRadius: 12, color: "white" }}><div style={{ fontSize: 24, fontWeight: 700 }}>{formatCurrency(totalExpenses)}</div><div style={{ fontSize: 14, opacity: 0.9 }}>Expenses</div></div><div style={{ background: netProfit >= 0 ? "linear-gradient(135deg, #3b82f6, #2563eb)" : "linear-gradient(135deg, #f59e0b, #d97706)", padding: 20, borderRadius: 12, color: "white" }}><div style={{ fontSize: 24, fontWeight: 700 }}>{formatCurrency(Math.abs(netProfit))}</div><div style={{ fontSize: 14, opacity: 0.9 }}>{netProfit >= 0 ? "Net Profit" : "Net Loss"}</div></div></div>
          <div style={{ marginBottom: 25, display: "flex", gap: 12, flexWrap: "wrap" }}><select value={selectedTransactionType} onChange={(e) => setSelectedTransactionType(e.target.value)} style={{ padding: 12, border: "1px solid var(--border)", borderRadius: 8, background: "var(--dark-light)", color: "var(--text)" }}><option value="all">All</option><option value="revenue">Revenue</option><option value="expense">Expense</option></select><select value={selectedPaymentMethod} onChange={(e) => setSelectedPaymentMethod(e.target.value)} style={{ padding: 12, border: "1px solid var(--border)", borderRadius: 8, background: "var(--dark-light)", color: "var(--text)" }}><option value="all">All</option><option value="cash">Cash</option><option value="online">Online</option><option value="credit">Credit</option><option value="ledger">Ledger</option></select></div>
          <div style={{ border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden", background: "var(--dark-light)" }}><table style={{ width: "100%", borderCollapse: "collapse" }}><thead style={{ background: "var(--dark-lighter)" }}><tr><th style={{ padding: 15, textAlign: "left" }}>Date</th><th style={{ padding: 15, textAlign: "left" }}>Description</th><th style={{ padding: 15 }}>Category</th><th style={{ padding: 15 }}>Payment</th><th style={{ padding: 15, textAlign: "right" }}>Amount</th><th style={{ padding: 15 }}></th></tr></thead><tbody>{filteredTx.map((t) => (<tr key={t.id} style={{ borderBottom: "1px solid var(--border)" }}><td style={{ padding: 15 }}>{t.date}</td><td style={{ padding: 15 }}>{t.description}</td><td style={{ padding: 15 }}><span style={{ padding: "4px 10px", borderRadius: 6, fontSize: 12, background: t.type === "revenue" ? "rgba(16,185,129,0.1)" : "rgba(239,68,68,0.1)", color: t.type === "revenue" ? "var(--success)" : "var(--danger)" }}>{t.category}</span></td><td style={{ padding: 15 }}>{t.paymentMethod}</td><td style={{ padding: 15, textAlign: "right", fontWeight: 600, color: t.type === "revenue" ? "var(--success)" : "var(--danger)" }}>{t.type === "revenue" ? "+" : "-"} {formatCurrency(t.amount)}</td><td style={{ padding: 15 }}><button type="button" className="action-btn danger" onClick={() => handleDeleteTransaction(t.id)}><i className="fas fa-trash" /></button></td></tr>))}</tbody></table></div>
          {showAddTransaction && (<div className="modal-overlay" onClick={() => setShowAddTransaction(false)}><div className="modal-content" onClick={(e) => e.stopPropagation()}><div className="modal-header"><h3>Add Transaction</h3><button type="button" className="modal-close" onClick={() => setShowAddTransaction(false)}><i className="fas fa-times" /></button></div><form onSubmit={handleAddTransaction}><div className="modal-body"><div className="form-group"><label>Type</label><select name="type" required style={{ width: "100%", padding: 12, border: "1px solid var(--border)", borderRadius: 8, background: "var(--dark-light)", color: "var(--text)" }}><option value="revenue">Revenue</option><option value="expense">Expense</option></select></div><div className="form-group"><label>Description</label><input type="text" name="description" required style={{ width: "100%", padding: 12, border: "1px solid var(--border)", borderRadius: 8, background: "var(--dark-light)", color: "var(--text)" }} /></div><div className="form-group"><label>Category</label><select name="category" required style={{ width: "100%", padding: 12, border: "1px solid var(--border)", borderRadius: 8, background: "var(--dark-light)", color: "var(--text)" }}><option value="sales">Sales</option><option value="rent">Rent</option><option value="fuel">Fuel</option><option value="salary">Salary</option><option value="other">Other</option></select></div><div className="form-group"><label>Payment</label><select name="paymentMethod" required style={{ width: "100%", padding: 12, border: "1px solid var(--border)", borderRadius: 8, background: "var(--dark-light)", color: "var(--text)" }}><option value="cash">Cash</option><option value="online">Online</option><option value="credit">Credit</option><option value="ledger">Ledger</option></select></div><div className="form-group"><label>Amount</label><input type="number" name="amount" step="0.01" required style={{ width: "100%", padding: 12, border: "1px solid var(--border)", borderRadius: 8, background: "var(--dark-light)", color: "var(--text)" }} /></div><div className="form-group"><label>Date</label><input type="date" name="date" required style={{ width: "100%", padding: 12, border: "1px solid var(--border)", borderRadius: 8, background: "var(--dark-light)", color: "var(--text)" }} /></div></div><div className="modal-footer"><button type="button" className="btn-secondary" onClick={() => setShowAddTransaction(false)}>Cancel</button><button type="submit" className="btn"><i className="fas fa-save" /> Add</button></div></form></div></div>
          )}
        </>
      );
    }
    if (activeNav === "reports") {
      const dailySales = orders.filter((o) => o.date === "2024-02-07" && o.status !== "cancelled").reduce((s, o) => s + o.total, 0);
      const monthlySales = orders.filter((o) => o.status !== "cancelled").reduce((s, o) => s + o.total, 0);
      return (<><div className="section-title"><h3><i className="fas fa-chart-pie" /> Reports</h3></div><div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 20 }}><div style={{ background: "var(--dark-light)", border: "1px solid var(--border)", borderRadius: 12, padding: 20, textAlign: "center" }} onClick={() => window.alert("Daily: " + formatCurrency(dailySales))}><i className="fas fa-calendar-day" style={{ fontSize: 32, color: "var(--primary)" }} /><div style={{ fontSize: 18, fontWeight: 700 }}>Daily Sales</div><div style={{ fontSize: 14, color: "var(--text-dark)" }}>{formatCurrency(dailySales)}</div></div><div style={{ background: "var(--dark-light)", border: "1px solid var(--border)", borderRadius: 12, padding: 20, textAlign: "center" }} onClick={() => window.alert("Monthly: " + formatCurrency(monthlySales))}><i className="fas fa-calendar-alt" style={{ fontSize: 32, color: "var(--success)" }} /><div style={{ fontSize: 18, fontWeight: 700 }}>Monthly Sales</div><div style={{ fontSize: 14, color: "var(--text-dark)" }}>{formatCurrency(monthlySales)}</div></div><div style={{ background: "var(--dark-light)", border: "1px solid var(--border)", borderRadius: 12, padding: 20, textAlign: "center" }}><i className="fas fa-user-tie" style={{ fontSize: 32, color: "var(--warning)" }} /><div style={{ fontSize: 18, fontWeight: 700 }}>Salesmen</div><div style={{ fontSize: 14, color: "var(--text-dark)" }}>{salesmen.length}</div></div></div><div style={{ padding: 25, background: "var(--dark-light)", borderRadius: 12, border: "1px solid var(--border)", marginTop: 25 }}><h4 style={{ marginBottom: 20 }}>Quick Overview</h4><div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 20 }}><div><div style={{ fontSize: 13, color: "var(--text-dark)" }}>Orders</div><div style={{ fontSize: 24, fontWeight: 700, color: "var(--primary)" }}>{orders.length}</div></div><div><div style={{ fontSize: 13, color: "var(--text-dark)" }}>Products</div><div style={{ fontSize: 24, fontWeight: 700, color: "var(--success)" }}>{products.length}</div></div><div><div style={{ fontSize: 13, color: "var(--text-dark)" }}>Salesmen</div><div style={{ fontSize: 24, fontWeight: 700, color: "var(--warning)" }}>{salesmen.filter((s) => s.status === "active").length}</div></div><div><div style={{ fontSize: 13, color: "var(--text-dark)" }}>Shops</div><div style={{ fontSize: 24, fontWeight: 700, color: "var(--info)" }}>{shops.length}</div></div></div></div></>);
    }
    if (activeNav === "history") {
      const filteredHistory = activityHistory.filter((h) => (historyFilter === "all" || h.type === historyFilter) && (historySearch === "" || [h.action, h.details, h.user].some((x) => String(x).toLowerCase().includes(historySearch.toLowerCase()))));
      return (<div><div className="section-title"><h3><i className="fas fa-history" /> Activity History</h3><p>Track activities</p></div><div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>{["all", "sale", "order", "product", "payment", "customer"].map((f) => (<button key={f} type="button" className={`filter-btn ${historyFilter === f ? "active" : ""}`} onClick={() => setHistoryFilter(f)}>{f === "all" ? "All" : f.charAt(0).toUpperCase() + f.slice(1)}</button>))}</div><div style={{ marginBottom: 20 }}><div className="input-wrapper"><i className="fas fa-search" /><input type="text" placeholder="Search..." value={historySearch} onChange={(e) => setHistorySearch(e.target.value)} /></div></div><div style={{ display: "flex", flexDirection: "column", gap: 12 }}>{filteredHistory.length === 0 ? <div style={{ textAlign: "center", padding: 40, color: "var(--text-dark)" }}>No activities found</div> : filteredHistory.map((h) => (<div key={h.id} style={{ background: "var(--dark-light)", border: "1px solid var(--border)", borderRadius: 12, padding: 16 }}><div style={{ display: "flex", justifyContent: "space-between" }}><div><div style={{ fontWeight: 600 }}>{h.action}</div><div style={{ fontSize: 14, color: "var(--text-dark)" }}>{h.details}</div><div style={{ fontSize: 13, color: "var(--text-dark)", marginTop: 8 }}>{h.user} • {h.timestamp}</div></div>{h.amount != null && <div style={{ fontWeight: 600, color: h.amount >= 0 ? "var(--success)" : "var(--danger)" }}>{h.amount >= 0 ? "+" : ""}{formatCurrency(h.amount)}</div>}</div></div>))}</div></div>);
    }
    if (activeNav === "settings") {
      return (<><div className="section-title"><h3><i className="fas fa-cog" /> Settings</h3></div><div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}><div style={{ background: "var(--dark-light)", border: "1px solid var(--border)", borderRadius: 12, padding: 20 }}><h4 style={{ marginBottom: 15, display: "flex", alignItems: "center", gap: 10 }}><i className="fas fa-store" style={{ color: "var(--primary)" }} /> Shop & Invoice</h4><p style={{ fontSize: 14, color: "var(--text-dark)", marginBottom: 15 }}>Company details and invoice settings</p><button type="button" className="btn" style={{ width: "100%" }} onClick={() => setShowSettings("invoice")}><i className="fas fa-file-invoice-dollar" /> Invoice Settings</button></div><div style={{ background: "var(--dark-light)", border: "1px solid var(--border)", borderRadius: 12, padding: 20 }}><h4 style={{ marginBottom: 15, display: "flex", alignItems: "center", gap: 10 }}><i className="fas fa-palette" style={{ color: "var(--warning)" }} /> Branding</h4><p style={{ fontSize: 14, color: "var(--text-dark)", marginBottom: 15 }}>App title and logo</p><button type="button" className="btn" style={{ width: "100%" }} onClick={() => setShowSettings("branding")}><i className="fas fa-paint-brush" /> Branding</button></div><div style={{ background: "var(--dark-light)", border: "1px solid var(--border)", borderRadius: 12, padding: 20 }}><h4 style={{ marginBottom: 15, display: "flex", alignItems: "center", gap: 10 }}><i className="fas fa-database" style={{ color: "var(--success)" }} /> Backup</h4><p style={{ fontSize: 14, color: "var(--text-dark)", marginBottom: 15 }}>Download or restore data</p><button type="button" className="btn" style={{ width: "100%", marginBottom: 10 }} onClick={handleBackupData}><i className="fas fa-download" /> Backup</button><label style={{ display: "block" }}><span className="btn-secondary" style={{ display: "block", width: "100%", textAlign: "center", cursor: "pointer", padding: 12 }}><i className="fas fa-upload" /> Restore</span><input type="file" accept=".json" onChange={handleRestoreData} style={{ display: "none" }} /></label></div></div>{showSettings === "invoice" && (<div className="modal-overlay" onClick={() => setShowSettings(false)}><div className="modal-content" onClick={(e) => e.stopPropagation()}><div className="modal-header"><h3>Invoice Settings</h3><button type="button" className="modal-close" onClick={() => setShowSettings(false)}><i className="fas fa-times" /></button></div><form onSubmit={handleSaveSettings}><div className="modal-body"><div className="form-group"><label>Company Name</label><input type="text" name="invoiceCompanyName" defaultValue={shopProfile.shopName} style={{ width: "100%", padding: 12, border: "1px solid var(--border)", borderRadius: 8, background: "var(--dark-light)", color: "var(--text)" }} /></div><div className="form-group"><label>Invoice Prefix</label><input type="text" name="invoicePrefix" defaultValue={settings.invoicePrefix} style={{ width: "100%", padding: 12, border: "1px solid var(--border)", borderRadius: 8, background: "var(--dark-light)", color: "var(--text)" }} /></div><div className="form-group"><label>Currency</label><select name="currency" defaultValue={settings.currency} style={{ width: "100%", padding: 12, border: "1px solid var(--border)", borderRadius: 8, background: "var(--dark-light)", color: "var(--text)" }}><option value="PKR">PKR</option><option value="USD">USD</option></select></div><div className="form-group"><label>Footer</label><textarea name="invoiceFooter" rows={3} defaultValue={settings.invoiceFooter} style={{ width: "100%", padding: 12, border: "1px solid var(--border)", borderRadius: 8, background: "var(--dark-light)", color: "var(--text)" }} /></div></div><div className="modal-footer"><button type="button" className="btn-secondary" onClick={() => setShowSettings(false)}>Cancel</button><button type="submit" className="btn"><i className="fas fa-save" /> Save</button></div></form></div></div>)}{showSettings === "branding" && (<div className="modal-overlay" onClick={() => setShowSettings(false)}><div className="modal-content" onClick={(e) => e.stopPropagation()}><div className="modal-header"><h3>Branding</h3><button type="button" className="modal-close" onClick={() => setShowSettings(false)}><i className="fas fa-times" /></button></div><form onSubmit={handleSaveSettings}><div className="modal-body"><div className="form-group"><label>Nav Title</label><input type="text" name="navTitle" defaultValue={settings.navTitle} style={{ width: "100%", padding: 12, border: "1px solid var(--border)", borderRadius: 8, background: "var(--dark-light)", color: "var(--text)" }} /></div><div className="form-group"><label>Nav Logo (emoji)</label><input type="text" name="navLogo" defaultValue={settings.navLogo || ""} placeholder="🏢" style={{ width: "100%", padding: 12, border: "1px solid var(--border)", borderRadius: 8, background: "var(--dark-light)", color: "var(--text)" }} /></div></div><div className="modal-footer"><button type="button" className="btn-secondary" onClick={() => setShowSettings(false)}>Cancel</button><button type="submit" className="btn"><i className="fas fa-save" /> Save</button></div></form></div></div>)}</>);
    }
    return (
      <div className="welcome-section">
        <i className={`fas ${item?.icon}`} style={{ color: "var(--primary)" }} />
        <h2>{item?.label}</h2>
        <p>Section content.</p>
      </div>
    );
  };

  if (!isAuthenticated) {
    return (
      <div className="auth-container">
        <div className="auth-box">
          {!showRegister ? (
            <div className="auth-form">
              <div className="auth-logo">
                <i className="fas fa-chart-line" />
                <h1>Smart Sales</h1>
                <p>Order Management System</p>
              </div>
              <form onSubmit={handleLogin}>
                <div className="form-group">
                  <label>Email Address</label>
                  <div className="input-wrapper">
                    <i className="fas fa-envelope" />
                    <input type="email" name="email" placeholder="Enter your email" required />
                  </div>
                </div>
                <div className="form-group">
                  <label>Password</label>
                  <div className="input-wrapper">
                    <i className="fas fa-lock" />
                    <input type="password" name="password" placeholder="Enter your password" required />
                  </div>
                </div>
                <button type="submit" className="btn">
                  <i className="fas fa-sign-in-alt" /> Sign In
                </button>
                <div className="auth-footer">
                  Don&apos;t have an account?{" "}
                  <a onClick={() => setShowRegister(true)} role="button" tabIndex={0} onKeyDown={(e) => e.key === "Enter" && setShowRegister(true)}>
                    Register here
                  </a>
                </div>
              </form>
            </div>
          ) : (
            <div className="auth-form">
              <div className="auth-logo">
                <i className="fas fa-user-plus" />
                <h1>Create Account</h1>
                <p>Join Smart Sales System</p>
              </div>
              <form onSubmit={handleRegister}>
                <div className="form-group">
                  <label>Full Name</label>
                  <div className="input-wrapper">
                    <i className="fas fa-user" />
                    <input type="text" name="name" placeholder="Enter your name" required />
                  </div>
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <div className="input-wrapper">
                    <i className="fas fa-envelope" />
                    <input type="email" name="email" placeholder="Enter your email" required />
                  </div>
                </div>
                <div className="form-group">
                  <label>Password</label>
                  <div className="input-wrapper">
                    <i className="fas fa-lock" />
                    <input type="password" name="password" placeholder="Create a password" required />
                  </div>
                </div>
                <button type="submit" className="btn">
                  <i className="fas fa-user-plus" /> Create Account
                </button>
                <div className="auth-footer">
                  Already have an account?{" "}
                  <a onClick={() => setShowRegister(false)} role="button" tabIndex={0} onKeyDown={(e) => e.key === "Enter" && setShowRegister(false)}>
                    Login here
                  </a>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      {sidebarOpen && (
        <div className="overlay active" onClick={toggleSidebar} role="button" tabIndex={0} aria-label="Close menu" onKeyDown={(e) => e.key === "Escape" && toggleSidebar()} />
      )}
      <aside className={`sidebar ${sidebarOpen ? "active" : ""}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">
            {settings.navLogoImage ? (
              <img src={settings.navLogoImage} alt="Logo" style={{ width: 48, height: 48, borderRadius: 8, objectFit: "cover" }} />
            ) : (
              <span style={{ fontSize: 32 }}>{settings.navLogo}</span>
            )}
            <h2>{settings.navTitle}</h2>
          </div>
          <div className="user-info">
            <div className="user-avatar">{currentUser?.name?.charAt(0).toUpperCase() ?? "A"}</div>
            <div className="user-details">
              <h4>{currentUser?.name ?? "Admin"}</h4>
              <p>Administrator</p>
            </div>
          </div>
        </div>
        <nav className="nav-menu">
          {Object.entries(groupedNavItems).map(([section, items]) => (
            <div key={section} className="nav-section">
              <div className="nav-section-title">{section}</div>
              {items.map((navItem) => (
                <Link
                  key={navItem.id}
                  href={paths.admin.section(navItem.id)}
                  className={`nav-item ${activeNav === navItem.id ? "active" : ""}`}
                  onClick={() => setSidebarOpen(false)}
                >
                  <i className={`fas ${navItem.icon}`} />
                  <span>{navItem.label}</span>
                </Link>
              ))}
            </div>
          ))}
        </nav>
        <button type="button" className="logout-nav-item" onClick={handleLogout}>
          <i className="fas fa-sign-out-alt" />
          <span>Logout</span>
        </button>
      </aside>
      <main className="main-content">
        <div className="topbar">
          <div className="topbar-left">
            <button type="button" className="menu-toggle" onClick={toggleSidebar} aria-label="Menu">
              <i className="fas fa-bars" />
            </button>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              {settings.navLogoImage ? (
                <img src={settings.navLogoImage} alt="Logo" style={{ width: 32, height: 32, borderRadius: 6, objectFit: "cover" }} />
              ) : (
                <span style={{ fontSize: 24 }}>{settings.navLogo}</span>
              )}
              <h3>{settings.navTitle}</h3>
            </div>
          </div>
          <div className="topbar-right">
            <button type="button" className="theme-toggle" onClick={toggleTheme} title="Toggle theme">
              <i className={`fas ${theme === "dark" ? "fa-sun" : "fa-moon"}`} />
            </button>
          </div>
        </div>
        <div className="content-area">{renderContent()}</div>
      </main>
    </div>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { paths } from "@/path";
import {
  formatCurrency,
  INITIAL_STATS,
  INITIAL_CUSTOMERS,
  INITIAL_PRODUCTS,
  INITIAL_ORDER_HISTORY,
  INITIAL_PRODUCTS_STOCK,
  INITIAL_SHOPS,
  SALES_REPORT,
} from "@/lib/salesman-data";

const SALESMAN_NAV = [
  { id: "dashboard", icon: "fa-home", label: "Dashboard" },
  { id: "customers", icon: "fa-users", label: "Customers" },
  { id: "create-order", icon: "fa-shopping-cart", label: "Create Order" },
  { id: "orders", icon: "fa-history", label: "Order History" },
  { id: "products", icon: "fa-boxes", label: "Products & Stock" },
  { id: "shops", icon: "fa-store", label: "Shops" },
  { id: "reports", icon: "fa-chart-bar", label: "Sales Reports" },
];
const SALESMAN_SECTION_IDS = new Set(SALESMAN_NAV.map((n) => n.id));

type OrderHistoryItem = (typeof INITIAL_ORDER_HISTORY)[0];
type CustomerLike = { id: number | string; name: string; shopName: string; area: string; phone: string; status: string; source?: "customer" | "shop" | "admin" };
const ADMIN_SHOPS: CustomerLike[] = [
  { id: "a_1", name: "Muhammad Arif", shopName: "Arif Whole Sale", area: "Model Town", phone: "0301-1111222", status: "active", source: "admin" },
  { id: "a_2", name: "Tariq Mehmood", shopName: "Mehmood Brothers", area: "Johar Town", phone: "0302-3334455", status: "active", source: "admin" },
  { id: "a_3", name: "Rashida Bibi", shopName: "New City Store", area: "Faisalabad", phone: "0303-5556677", status: "active", source: "admin" },
];

type OrderCartItem = { id: number; name: string; price: number; icon?: string; quantity: number };

export function SalesmanPanel() {
  const pathname = usePathname();
  const router = useRouter();
  const sectionFromUrl = pathname?.replace(new RegExp(`^${paths.salesman.base.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}/?`), "").split("/")[0] || "";
  const currentView = SALESMAN_SECTION_IDS.has(sectionFromUrl) ? sectionFromUrl : "dashboard";

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [stats] = useState(INITIAL_STATS);
  const [customers, setCustomers] = useState(INITIAL_CUSTOMERS);
  const [shops, setShops] = useState(INITIAL_SHOPS);
  const [orderHistory, setOrderHistory] = useState<OrderHistoryItem[]>(INITIAL_ORDER_HISTORY);
  const [productsStock] = useState(INITIAL_PRODUCTS_STOCK);
  const [searchQuery, setSearchQuery] = useState("");
  const [orderStep, setOrderStep] = useState(1);
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerLike | null>(null);
  const [orderItems, setOrderItems] = useState<OrderCartItem[]>([]);
  const [orderCustomerSearch, setOrderCustomerSearch] = useState("");
  const [orderProductSearch, setOrderProductSearch] = useState("");
  const [orderHistoryFilter, setOrderHistoryFilter] = useState<"all" | "pending" | "approved" | "rejected">("all");
  const [orderHistorySearch, setOrderHistorySearch] = useState("");
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<OrderHistoryItem | null>(null);
  const [showOrderDetailModal, setShowOrderDetailModal] = useState(false);
  const [productSearchQuery, setProductSearchQuery] = useState("");
  const [stockFilter, setStockFilter] = useState<"all" | "in-stock" | "low-stock" | "out-of-stock">("all");
  const [shopSearchQuery, setShopSearchQuery] = useState("");
  const [reportPeriod, setReportPeriod] = useState<"daily" | "weekly" | "monthly">("daily");
  const [showAddShopModal, setShowAddShopModal] = useState(false);
  const [newShop, setNewShop] = useState({ name: "", owner: "", area: "", phone: "" });
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [userProfileImage, setUserProfileImage] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = localStorage.getItem("sales_salesman_auth");
    const savedTheme = localStorage.getItem("sales_salesman_theme") as "dark" | "light" | null;
    if (saved === "1") setIsAuthenticated(true);
    if (savedTheme === "light" || savedTheme === "dark") {
      setTheme(savedTheme);
      document.documentElement.setAttribute("data-theme", savedTheme);
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    if (typeof window !== "undefined") localStorage.setItem("sales_salesman_theme", theme);
  }, [theme]);

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    if (!username.trim() || !password) {
      setError("Please enter both username and password");
      return;
    }
    if (username === "salesman" && password === "password") {
      setIsAuthenticated(true);
      setUsername("");
      if (typeof window !== "undefined") localStorage.setItem("sales_salesman_auth", "1");
    } else {
      setError("Invalid credentials. Try: salesman/password");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    router.push(paths.salesman.dashboard);
    setUsername("");
    setPassword("");
    if (typeof window !== "undefined") localStorage.removeItem("sales_salesman_auth");
  };

  const toggleSidebar = () => setSidebarOpen((o) => !o);
  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  const openOrderModal = () => {
    setShowOrderModal(true);
    setOrderStep(1);
    setSelectedCustomer(null);
    setOrderItems([]);
    setOrderCustomerSearch("");
  };
  const closeOrderModal = () => {
    setShowOrderModal(false);
    setOrderCustomerSearch("");
  };
  const selectCustomer = (customer: CustomerLike) => {
    setSelectedCustomer(customer);
    setOrderStep(2);
  };
  const toggleProductSelection = (product: (typeof INITIAL_PRODUCTS_STOCK)[0]) => {
    const existing = orderItems.find((i) => i.id === product.id);
    if (existing) setOrderItems(orderItems.filter((i) => i.id !== product.id));
    else setOrderItems([...orderItems, { id: product.id, name: product.name, price: product.price, icon: product.icon ?? undefined, quantity: 1 }]);
  };
  const updateProductQuantity = (productId: number, change: number) => {
    setOrderItems(orderItems.map((item) => (item.id === productId ? { ...item, quantity: Math.max(1, item.quantity + change) } : item)));
  };
  const calculateOrderTotal = () => orderItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const submitOrder = () => {
    if (!selectedCustomer) return;
    const total = calculateOrderTotal();
    const newOrder: OrderHistoryItem = {
      id: "ORD-" + String(orderHistory.length + 1).padStart(3, "0"),
      customer: { name: selectedCustomer.name, shopName: selectedCustomer.shopName, area: selectedCustomer.area },
      items: orderItems.map((i) => ({ name: i.name, quantity: i.quantity, price: i.price, icon: i.icon ?? "📦" })),
      total,
      status: "pending",
      date: new Date().toISOString().split("T")[0],
      time: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
    };
    setOrderHistory([newOrder, ...orderHistory]);
    setShowOrderModal(false);
    router.push(paths.salesman.orders);
    setOrderStep(1);
    setSelectedCustomer(null);
    setOrderItems([]);
    setOrderCustomerSearch("");
    if (typeof window !== "undefined") window.alert(`Order sent to Admin!\n\nOrder ID: ${newOrder.id}\nCustomer: ${selectedCustomer.shopName}\nItems: ${orderItems.length}\nTotal: Rs. ${total.toLocaleString()}`);
  };
  const viewOrderDetails = (order: OrderHistoryItem) => {
    setSelectedOrder(order);
    setShowOrderDetailModal(true);
  };
  const closeOrderDetails = () => {
    setSelectedOrder(null);
    setShowOrderDetailModal(false);
  };
  const openAddShopModal = () => {
    setShowAddShopModal(true);
    setSidebarOpen(false);
  };
  const closeAddShopModal = () => {
    setShowAddShopModal(false);
    setNewShop({ name: "", owner: "", area: "", phone: "" });
  };
  const addNewShop = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newShop.name || !newShop.owner || !newShop.area || !newShop.phone) {
      if (typeof window !== "undefined") window.alert("Please fill all fields");
      return;
    }
    setShops([...shops, { id: shops.length + 1, name: newShop.name, owner: newShop.owner, area: newShop.area, phone: newShop.phone, status: "active" }]);
    setCustomers([...customers, { id: customers.length + 1, name: newShop.owner, shopName: newShop.name, area: newShop.area, phone: newShop.phone, status: "active" }]);
    setShowAddShopModal(false);
    setNewShop({ name: "", owner: "", area: "", phone: "" });
    if (typeof window !== "undefined") window.alert("New shop added successfully!");
  };
  const getStockStatus = (p: { stock: number; lowStockThreshold: number }) => {
    if (p.stock === 0) return "out-of-stock";
    if (p.stock <= p.lowStockThreshold) return "low-stock";
    return "in-stock";
  };
  const getFilteredCustomers = () => {
    if (!searchQuery) return customers;
    const q = searchQuery.toLowerCase();
    return customers.filter((c) => c.name.toLowerCase().includes(q) || c.shopName.toLowerCase().includes(q) || c.area.toLowerCase().includes(q));
  };
  const handleProfileImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setUserProfileImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };
  const removeProfileImage = () => setUserProfileImage(null);

  if (!isAuthenticated) {
    return (
      <div className="sales-auth-container">
        <div className="sales-auth-box">
          <div className="sales-auth-logo">
            <i className="fas fa-briefcase" />
            <h1>Smart Sales</h1>
            <p>Salesman Portal</p>
            <span className="role-badge">Salesman Access</span>
          </div>
          {error && (
            <div style={{ color: "var(--danger)", marginBottom: 16, fontSize: 14, display: "flex", alignItems: "center", gap: 8 }}>
              <i className="fas fa-exclamation-circle" />
              {error}
            </div>
          )}
          <form onSubmit={handleLogin}>
            <div className="sales-form-group">
              <label>Username</label>
              <div className="sales-input-wrapper">
                <i className="fas fa-user" />
                <input
                  type="text"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="sales-form-group">
              <label>Password</label>
              <div className="sales-input-wrapper">
                <i className="fas fa-lock" />
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>
            <button type="submit" className="sales-btn-primary">
              Sign In
            </button>
          </form>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    if (currentView === "dashboard") {
      return (
        <>
          <div className="sales-stats-grid">
            <div className="sales-stat-card">
              <div className="sales-stat-header">
                <div className="sales-stat-icon">
                  <i className="fas fa-dollar-sign" />
                </div>
                <div className="sales-stat-trend up">
                  <i className="fas fa-arrow-up" />
                  <span>+12%</span>
                </div>
              </div>
              <div className="sales-stat-body">
                <div className="sales-stat-label">Today&apos;s Sales</div>
                <div className="sales-stat-value">{formatCurrency(stats.todaySales)}</div>
              </div>
            </div>
            <div className="sales-stat-card success">
              <div className="sales-stat-header">
                <div className="sales-stat-icon">
                  <i className="fas fa-shopping-bag" />
                </div>
                <div className="sales-stat-trend up">
                  <i className="fas fa-arrow-up" />
                  <span>+8%</span>
                </div>
              </div>
              <div className="sales-stat-body">
                <div className="sales-stat-label">Total Orders</div>
                <div className="sales-stat-value">{stats.totalOrders}</div>
              </div>
            </div>
            <div className="sales-stat-card warning">
              <div className="sales-stat-header">
                <div className="sales-stat-icon">
                  <i className="fas fa-clock" />
                </div>
                <div className="sales-stat-trend down">
                  <i className="fas fa-arrow-down" />
                  <span>-3%</span>
                </div>
              </div>
              <div className="sales-stat-body">
                <div className="sales-stat-label">Pending Orders</div>
                <div className="sales-stat-value">{stats.pendingOrders}</div>
              </div>
            </div>
            <div className="sales-stat-card info">
              <div className="sales-stat-header">
                <div className="sales-stat-icon">
                  <i className="fas fa-users" />
                </div>
                <div className="sales-stat-trend up">
                  <i className="fas fa-arrow-up" />
                  <span>+15%</span>
                </div>
              </div>
              <div className="sales-stat-body">
                <div className="sales-stat-label">Total Customers</div>
                <div className="sales-stat-value">{stats.totalCustomers}</div>
              </div>
            </div>
          </div>
          <div style={{ marginTop: 24 }}>
            <h3 style={{ color: "var(--light)", marginBottom: 16, fontSize: 18 }}>
              <i className="fas fa-bolt" style={{ marginRight: 8, color: "var(--primary)" }} />
              Quick Actions
            </h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <button
                type="button"
                className="sales-btn-primary"
                style={{ width: "auto", padding: "12px 24px" }}
                onClick={() => router.push(paths.salesman.createOrder)}
              >
                <i className="fas fa-plus-circle" /> New Order
              </button>
              <button type="button" className="sales-btn-secondary" onClick={() => router.push(paths.salesman.customers)}>
                <i className="fas fa-users" style={{ marginRight: 8 }} /> View Customers
              </button>
              <button type="button" className="sales-btn-secondary" onClick={() => router.push(paths.salesman.reports)}>
                <i className="fas fa-chart-line" style={{ marginRight: 8 }} /> Sales Report
              </button>
              <button type="button" className="sales-btn-secondary" onClick={() => router.push(paths.salesman.products)}>
                <i className="fas fa-box" style={{ marginRight: 8 }} /> Products
              </button>
            </div>
          </div>
        </>
      );
    }

    if (currentView === "customers") {
      const filtered = getFilteredCustomers();
      return (
        <div className="customers-section">
          <div className="customers-header">
            <h2 className="section-title">Customers</h2>
            <div className="search-bar" style={{ position: "relative" }}>
              <i className="fas fa-search" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--text-dark)" }} />
              <input type="text" placeholder="Search customers..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} style={{ paddingLeft: 40 }} />
            </div>
          </div>
          <table className="customers-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Shop Name</th>
                <th>Area</th>
                <th>Phone</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id}>
                  <td>
                    <div className="customer-info">
                      <div className="customer-avatar">{c.name.charAt(0)}</div>
                      <div>{c.name}</div>
                    </div>
                  </td>
                  <td>{c.shopName}</td>
                  <td>{c.area}</td>
                  <td>{c.phone}</td>
                  <td><span className={`status-badge ${c.status}`}>{c.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="customer-cards">
            {filtered.map((c) => (
              <div key={c.id} className="customer-card-mobile">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div className="customer-avatar">{c.name.charAt(0)}</div>
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 600, color: "var(--light)", marginBottom: 3 }}>{c.name}</div>
                      <div style={{ fontSize: 13, color: "var(--text-dark)" }}>{c.shopName}</div>
                    </div>
                  </div>
                  <span className={`status-badge ${c.status}`}>{c.status}</span>
                </div>
                <div style={{ display: "flex", gap: 15, fontSize: 13, color: "var(--text)" }}>
                  <span><i className="fas fa-map-marker-alt" style={{ marginRight: 6 }} />{c.area}</span>
                  <span><i className="fas fa-phone" style={{ marginRight: 6 }} />{c.phone}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (currentView === "create-order") {
      const shopCustomers = shops.map((s) => ({ id: "s_" + s.id, name: s.owner, shopName: s.name, area: s.area, phone: s.phone, status: s.status, source: "shop" as const }));
      const existingNames = new Set([...customers.map((c) => c.shopName.toLowerCase()), ...shopCustomers.map((s) => s.shopName.toLowerCase())]);
      const newAdminShops = ADMIN_SHOPS.filter((a) => !existingNames.has(a.shopName.toLowerCase()));
      const allCustomers: CustomerLike[] = [...customers.map((c) => ({ ...c, source: "customer" as const })), ...shopCustomers, ...newAdminShops];
      const filteredCustomers = orderCustomerSearch
        ? allCustomers.filter((c) => {
            const q = orderCustomerSearch.toLowerCase();
            return c.shopName.toLowerCase().includes(q) || c.name.toLowerCase().includes(q) || c.area.toLowerCase().includes(q);
          })
        : allCustomers;
      const filteredProducts = orderProductSearch
        ? productsStock.filter((p) => p.name.toLowerCase().includes(orderProductSearch.toLowerCase()))
        : productsStock;
      const total = calculateOrderTotal();

      return (
        <div className="customers-section">
          <div className="customers-header" style={{ marginBottom: 25 }}>
            <h2 className="section-title"><i className="fas fa-shopping-cart" style={{ marginRight: 10 }} />Create New Order</h2>
            <button
              type="button"
              className="sales-btn-primary"
              onClick={() => { setOrderStep(1); setSelectedCustomer(null); setOrderItems([]); setOrderCustomerSearch(""); setOrderProductSearch(""); }}
            >
              <i className="fas fa-plus" style={{ marginRight: 8 }} /> New Order
            </button>
          </div>
          <div style={{ display: "flex", gap: 10, marginBottom: 15, flexWrap: "wrap" }}>
            <span style={{ fontSize: 12, background: "rgba(37,99,235,0.1)", color: "var(--primary)", padding: "4px 10px", borderRadius: 20, fontWeight: 600 }}>👤 Mere Customers</span>
            <span style={{ fontSize: 12, background: "rgba(16,185,129,0.1)", color: "var(--success)", padding: "4px 10px", borderRadius: 20, fontWeight: 600 }}>🏪 Meri Shops</span>
            <span style={{ fontSize: 12, background: "rgba(245,158,11,0.1)", color: "var(--warning)", padding: "4px 10px", borderRadius: 20, fontWeight: 600 }}>🔧 Admin Shops</span>
          </div>
          <div style={{ position: "relative", marginBottom: 15 }}>
            <i className="fas fa-search" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--text-dark)" }} />
            <input type="text" placeholder="Shop name, owner ya area se dhundein..." value={orderCustomerSearch} onChange={(e) => setOrderCustomerSearch(e.target.value)} className="search-input" style={{ paddingLeft: 40, width: "100%" }} />
          </div>
          <div className="customer-list">
            {filteredCustomers.length === 0 ? (
              <div style={{ textAlign: "center", padding: 30, color: "var(--text-dark)" }}>Koi shop nahi mili &quot;{orderCustomerSearch}&quot;</div>
            ) : (
              filteredCustomers.map((cust) => (
                <div
                  key={cust.id}
                  className={`customer-item ${selectedCustomer?.id === cust.id ? "selected" : ""}`}
                  onClick={() => selectCustomer(cust)}
                  style={{ borderLeft: cust.source === "admin" ? "3px solid var(--warning)" : cust.source === "shop" ? "3px solid var(--success)" : "3px solid var(--primary)" }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div className="customer-name">{cust.shopName}</div>
                    <span style={{ fontSize: 10, padding: "2px 7px", borderRadius: 10, fontWeight: 600, background: cust.source === "admin" ? "rgba(245,158,11,0.15)" : cust.source === "shop" ? "rgba(16,185,129,0.15)" : "rgba(37,99,235,0.15)", color: cust.source === "admin" ? "var(--warning)" : cust.source === "shop" ? "var(--success)" : "var(--primary)" }}>
                      {cust.source === "admin" ? "Admin" : cust.source === "shop" ? "My Shop" : "Customer"}
                    </span>
                  </div>
                  <div className="customer-details">
                    <div className="customer-detail"><i className="fas fa-user" style={{ fontSize: 12 }} />{cust.name}</div>
                    <div className="customer-detail"><i className="fas fa-map-marker-alt" style={{ fontSize: 12 }} />{cust.area}</div>
                    <div className="customer-detail"><i className="fas fa-phone" style={{ fontSize: 12 }} />{cust.phone}</div>
                  </div>
                </div>
              ))
            )}
          </div>
          {selectedCustomer && (
            <>
              <div style={{ position: "relative", marginBottom: 20, marginTop: 20 }}>
                <i className="fas fa-search" style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: "var(--text-dark)", zIndex: 1 }} />
                <input type="text" placeholder="Product ka naam search karein..." value={orderProductSearch} onChange={(e) => setOrderProductSearch(e.target.value)} style={{ width: "100%", padding: "12px 45px", background: "var(--dark-light)", border: "1.5px solid var(--border)", borderRadius: 12, color: "var(--light)", fontSize: 14 }} />
                {orderProductSearch && <button type="button" onClick={() => setOrderProductSearch("")} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "var(--dark-lighter)", border: "none", color: "var(--text-dark)", cursor: "pointer", borderRadius: "50%", width: 24, height: 24 }}><i className="fas fa-times" /></button>}
              </div>
              <div className="product-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 16 }}>
                {filteredProducts.map((product) => {
                  const orderItem = orderItems.find((i) => i.id === product.id);
                  const isSelected = !!orderItem;
                  const status = getStockStatus(product);
                  return (
                    <div
                      key={product.id}
                      className={`product-card ${isSelected ? "selected" : ""} ${status === "out-of-stock" ? "disabled" : ""}`}
                      onClick={() => status !== "out-of-stock" && toggleProductSelection(product)}
                      style={{ opacity: status === "out-of-stock" ? 0.5 : 1, cursor: status === "out-of-stock" ? "not-allowed" : "pointer", padding: 16, background: "var(--dark)", border: "1px solid var(--border)", borderRadius: 14 }}
                    >
                      {isSelected && <div className="selected-badge"><i className="fas fa-check" /></div>}
                      <div style={{ width: 52, height: 52, borderRadius: 10, background: "var(--dark-lighter)", border: "1.5px dashed var(--border)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 6 }}>
                        <i className="fas fa-box" style={{ fontSize: 18, color: "var(--primary)", opacity: 0.7 }} />
                      </div>
                      <div className="product-name" style={{ fontWeight: 600, color: "var(--light)", marginBottom: 4 }}>{product.name}</div>
                      <div className="product-price" style={{ color: "var(--text-dark)", fontSize: 14 }}>{formatCurrency(product.price)}</div>
                      <div style={{ fontSize: 11, fontWeight: 600, color: status === "in-stock" ? "var(--success)" : status === "low-stock" ? "var(--warning)" : "var(--danger)", marginTop: 4 }}>
                        {status === "out-of-stock" ? "❌ Out of Stock" : status === "low-stock" ? "⚠️ Low: " + product.stock : "✅ " + product.stock + " left"}
                      </div>
                      {isSelected && orderItem && (
                        <div className="product-quantity" style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 10 }} onClick={(e) => e.stopPropagation()}>
                          <button type="button" className="quantity-btn" onClick={() => updateProductQuantity(product.id, -1)}><i className="fas fa-minus" /></button>
                          <span className="quantity-value">{orderItem.quantity}</span>
                          <button type="button" className="quantity-btn" onClick={() => updateProductQuantity(product.id, 1)}><i className="fas fa-plus" /></button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              <div style={{ marginTop: 20, padding: 20, background: "var(--dark-light)", borderTop: "1px solid var(--border)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 15 }}>
                  <span style={{ fontSize: 16, color: "var(--text)" }}>{orderItems.length} items selected</span>
                  <span style={{ fontSize: 20, fontWeight: 700, color: "var(--primary)" }}>Total: {formatCurrency(total)}</span>
                </div>
                <button type="button" className="sales-btn-primary" onClick={submitOrder} disabled={orderItems.length === 0}>
                  <i className="fas fa-paper-plane" style={{ marginRight: 8 }} /> Send Order to Admin
                </button>
              </div>
            </>
          )}
        </div>
      );
    }

    if (currentView === "orders") {
      let filtered = orderHistoryFilter === "all" ? orderHistory : orderHistory.filter((o) => o.status === orderHistoryFilter);
      if (orderHistorySearch) {
        const q = orderHistorySearch.toLowerCase();
        filtered = filtered.filter((o) => o.id.toLowerCase().includes(q) || o.customer.shopName.toLowerCase().includes(q) || o.customer.name.toLowerCase().includes(q) || o.customer.area.toLowerCase().includes(q));
      }
      const filterBtns = [
        { key: "all" as const, label: "Sab Orders", icon: "fas fa-list", count: orderHistory.length, color: "var(--primary)", bg: "rgba(37,99,235,0.1)" },
        { key: "pending" as const, label: "Pending", icon: "fas fa-clock", count: orderHistory.filter((o) => o.status === "pending").length, color: "var(--warning)", bg: "rgba(245,158,11,0.1)" },
        { key: "approved" as const, label: "Approved", icon: "fas fa-check-circle", count: orderHistory.filter((o) => o.status === "approved").length, color: "var(--success)", bg: "rgba(16,185,129,0.1)" },
        { key: "rejected" as const, label: "Rejected", icon: "fas fa-times-circle", count: orderHistory.filter((o) => o.status === "rejected").length, color: "var(--danger)", bg: "rgba(239,68,68,0.1)" },
      ];
      return (
        <div className="customers-section">
          <div className="customers-header" style={{ marginBottom: 20 }}>
            <h2 className="section-title"><i className="fas fa-history" style={{ marginRight: 10 }} />Order History</h2>
          </div>
          <div style={{ position: "relative", marginBottom: 15 }}>
            <i className="fas fa-search" style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: "var(--text-dark)" }} />
            <input type="text" placeholder="Order ID, shop name, customer ya area se search karein..." value={orderHistorySearch} onChange={(e) => setOrderHistorySearch(e.target.value)} style={{ width: "100%", padding: "12px 45px", background: "var(--dark)", border: "1.5px solid var(--border)", borderRadius: 12, color: "var(--light)", fontSize: 14 }} />
            {orderHistorySearch && <button type="button" onClick={() => setOrderHistorySearch("")} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "var(--dark-lighter)", border: "none", color: "var(--text-dark)", cursor: "pointer", borderRadius: "50%", width: 24, height: 24 }}><i className="fas fa-times" /></button>}
          </div>
          <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
            {filterBtns.map((btn) => (
              <button
                key={btn.key}
                type="button"
                onClick={() => setOrderHistoryFilter(btn.key)}
                style={{ padding: "10px 18px", borderRadius: 10, border: orderHistoryFilter === btn.key ? `2px solid ${btn.color}` : "2px solid var(--border)", background: orderHistoryFilter === btn.key ? btn.bg : "var(--dark)", color: orderHistoryFilter === btn.key ? btn.color : "var(--text)", cursor: "pointer", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 8 }}
              >
                <i className={btn.icon} />
                {btn.label}
                <span style={{ background: orderHistoryFilter === btn.key ? btn.color : "var(--dark-lighter)", color: orderHistoryFilter === btn.key ? "white" : "var(--text-dark)", borderRadius: 20, padding: "1px 8px", fontSize: 12, fontWeight: 700 }}>{btn.count}</span>
              </button>
            ))}
          </div>
          {filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 20px", background: "var(--dark-light)", borderRadius: 16, border: "1.5px solid var(--border)" }}>
              <i className="fas fa-inbox" style={{ fontSize: 60, color: "var(--text-dark)", opacity: 0.3, marginBottom: 20, display: "block" }} />
              <div style={{ fontSize: 18, fontWeight: 600, color: "var(--text)", marginBottom: 8 }}>Koi order nahi mila</div>
              <div style={{ fontSize: 14, color: "var(--text-dark)" }}>{orderHistorySearch ? "Apni search query ko badal kar dobara try karein" : "Abhi tak koi order nahi hai"}</div>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {filtered.map((order) => (
                <div
                  key={order.id}
                  onClick={() => viewOrderDetails(order)}
                  style={{ background: "var(--dark)", border: "1px solid var(--border)", borderRadius: 14, padding: 20, cursor: "pointer" }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                    <span style={{ fontSize: 12, padding: "4px 10px", borderRadius: 20, fontWeight: 600, background: order.status === "approved" ? "rgba(16,185,129,0.15)" : order.status === "rejected" ? "rgba(239,68,68,0.15)" : "rgba(245,158,11,0.15)", color: order.status === "approved" ? "var(--success)" : order.status === "rejected" ? "var(--danger)" : "var(--warning)" }}>
                      {order.status === "approved" ? "✅ Approved" : order.status === "rejected" ? "❌ Rejected" : "⏳ Pending"}
                    </span>
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "var(--light)", marginBottom: 4 }}>{order.customer.shopName}</div>
                  <div style={{ fontSize: 12, color: "var(--text-dark)", marginBottom: 10 }}><i className="fas fa-map-marker-alt" style={{ marginRight: 5 }} />{order.customer.area} • {order.date}</div>
                  <div style={{ display: "flex", gap: 6, marginBottom: 10, flexWrap: "wrap" }}>
                    {order.items.slice(0, 3).map((item, idx) => <span key={idx} style={{ fontSize: 18 }}>{item.icon}</span>)}
                    {order.items.length > 3 && <span style={{ fontSize: 12, color: "var(--text-dark)" }}>+{order.items.length - 3}</span>}
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 10, borderTop: "1px solid var(--border)" }}>
                    <span style={{ fontSize: 12, color: "var(--text-dark)" }}>{order.items.length} items</span>
                    <span style={{ fontSize: 15, fontWeight: 700, color: "var(--primary)" }}>{formatCurrency(order.total)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      );
    }

    if (currentView === "products") {
      const statusFiltered = stockFilter === "all" ? productsStock : productsStock.filter((p) => getStockStatus(p) === stockFilter);
      const filteredProducts = productSearchQuery ? statusFiltered.filter((p) => p.name.toLowerCase().includes(productSearchQuery.toLowerCase())) : statusFiltered;
      const inStockCount = productsStock.filter((p) => getStockStatus(p) === "in-stock").length;
      const lowStockCount = productsStock.filter((p) => getStockStatus(p) === "low-stock").length;
      const outStockCount = productsStock.filter((p) => getStockStatus(p) === "out-of-stock").length;
      const lowStockProducts = productsStock.filter((p) => getStockStatus(p) === "low-stock" || getStockStatus(p) === "out-of-stock");
      const filterBtns = [
        { key: "all" as const, label: "Sab Products", count: productsStock.length, color: "var(--primary)", bg: "rgba(37,99,235,0.1)" },
        { key: "in-stock" as const, label: "In Stock", count: inStockCount, color: "var(--success)", bg: "rgba(16,185,129,0.1)" },
        { key: "low-stock" as const, label: "Low Stock", count: lowStockCount, color: "var(--warning)", bg: "rgba(245,158,11,0.1)" },
        { key: "out-of-stock" as const, label: "Out of Stock", count: outStockCount, color: "var(--danger)", bg: "rgba(239,68,68,0.1)" },
      ];
      return (
        <div>
          {lowStockProducts.length > 0 && (
            <div style={{ background: "rgba(245,158,11,0.1)", border: "1px solid var(--warning)", borderRadius: 12, padding: "16px 20px", marginBottom: 25, display: "flex", alignItems: "center", gap: 12 }}>
              <i className="fas fa-exclamation-triangle" style={{ fontSize: 24, color: "var(--warning)" }} />
              <div>
                <div style={{ fontWeight: 600, color: "var(--warning)", marginBottom: 4 }}>{lowStockProducts.length} Product(s) Running Low!</div>
                <div style={{ fontSize: 13, color: "var(--text-dark)" }}>Check stock levels and reorder soon</div>
              </div>
            </div>
          )}
          <div className="customers-section">
            <div className="customers-header">
              <h2 className="section-title"><i className="fas fa-boxes" style={{ marginRight: 10 }} />Products & Stock</h2>
            </div>
            <div style={{ position: "relative", marginBottom: 15, marginTop: 10 }}>
              <i className="fas fa-search" style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: "var(--text-dark)" }} />
              <input type="text" placeholder="Product name se search karein..." value={productSearchQuery} onChange={(e) => setProductSearchQuery(e.target.value)} style={{ width: "100%", padding: "12px 45px", background: "var(--dark)", border: "1.5px solid var(--border)", borderRadius: 12, color: "var(--light)", fontSize: 14 }} />
              {productSearchQuery && <button type="button" onClick={() => setProductSearchQuery("")} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "var(--dark-lighter)", border: "none", color: "var(--text-dark)", cursor: "pointer", borderRadius: "50%", width: 24, height: 24 }}><i className="fas fa-times" /></button>}
            </div>
            <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
              {filterBtns.map((btn) => (
                <button key={btn.key} type="button" onClick={() => setStockFilter(btn.key)} style={{ padding: "10px 18px", borderRadius: 10, border: stockFilter === btn.key ? `2px solid ${btn.color}` : "2px solid var(--border)", background: stockFilter === btn.key ? btn.bg : "var(--dark)", color: stockFilter === btn.key ? btn.color : "var(--text)", cursor: "pointer", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 8 }}>
                  {btn.label}
                  <span style={{ background: stockFilter === btn.key ? btn.color : "var(--dark-lighter)", color: stockFilter === btn.key ? "white" : "var(--text-dark)", borderRadius: 20, padding: "1px 8px", fontSize: 12, fontWeight: 700 }}>{btn.count}</span>
                </button>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
              {filteredProducts.map((p) => {
                const status = getStockStatus(p);
                return (
                  <div key={p.id} style={{ background: "var(--dark)", border: `1px solid ${status === "out-of-stock" ? "rgba(239,68,68,0.3)" : status === "low-stock" ? "rgba(245,158,11,0.3)" : "var(--border)"}`, borderRadius: 14, padding: 20 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 15 }}>
                      <div style={{ width: 50, height: 50, borderRadius: 12, background: "linear-gradient(135deg, var(--primary), var(--secondary))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>{p.icon ?? "📦"}</div>
                      <span className={`status-badge ${status === "out-of-stock" ? "inactive" : status === "low-stock" ? "pending" : "active"}`}>{status === "out-of-stock" ? "Out of Stock" : status === "low-stock" ? "Low Stock" : "In Stock"}</span>
                    </div>
                    <div style={{ fontSize: 18, fontWeight: 600, color: "var(--light)", marginBottom: 8 }}>{p.name}</div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 16, fontWeight: 600, color: "var(--primary)" }}>{formatCurrency(p.price)}</span>
                      <span style={{ fontSize: 14, color: "var(--text-dark)" }}>Stock: {p.stock}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      );
    }

    if (currentView === "shops") {
      const filteredShops = shopSearchQuery ? shops.filter((s) => s.name.toLowerCase().includes(shopSearchQuery.toLowerCase()) || s.owner.toLowerCase().includes(shopSearchQuery.toLowerCase()) || s.area.toLowerCase().includes(shopSearchQuery.toLowerCase()) || s.phone.includes(shopSearchQuery)) : shops;
      return (
        <div className="customers-section">
          <div className="customers-header">
            <h2 className="section-title"><i className="fas fa-store" style={{ marginRight: 10 }} />Shops</h2>
            <button type="button" className="sales-btn-primary" onClick={openAddShopModal}><i className="fas fa-plus" style={{ marginRight: 8 }} /> Add New Shop</button>
          </div>
          <div style={{ position: "relative", marginBottom: 20, marginTop: 10 }}>
            <i className="fas fa-search" style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: "var(--text-dark)" }} />
            <input type="text" placeholder="Shop name, owner, area ya phone se search karein..." value={shopSearchQuery} onChange={(e) => setShopSearchQuery(e.target.value)} style={{ width: "100%", padding: "12px 45px", background: "var(--dark)", border: "1.5px solid var(--border)", borderRadius: 12, color: "var(--light)", fontSize: 14 }} />
            {shopSearchQuery && <button type="button" onClick={() => setShopSearchQuery("")} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "var(--dark-lighter)", border: "none", color: "var(--text-dark)", cursor: "pointer", borderRadius: "50%", width: 24, height: 24 }}><i className="fas fa-times" /></button>}
          </div>
          {filteredShops.length === 0 ? (
            <div style={{ textAlign: "center", padding: 40, color: "var(--text-dark)" }}><i className="fas fa-search" style={{ fontSize: 40, marginBottom: 15, display: "block", opacity: 0.3 }} />Koi shop nahi mili</div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
              {filteredShops.map((shop) => (
                <div key={shop.id} style={{ background: "var(--dark)", border: "1px solid var(--border)", borderRadius: 14, padding: 20 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 15 }}>
                    <div style={{ width: 50, height: 50, borderRadius: 12, background: "linear-gradient(135deg, var(--primary), var(--secondary))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>🏪</div>
                    <span className={`status-badge ${shop.status}`}>{shop.status}</span>
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 600, color: "var(--light)", marginBottom: 8 }}>{shop.name}</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 14, color: "var(--text)" }}>
                    <div><i className="fas fa-user" style={{ width: 16, marginRight: 8, color: "var(--text-dark)" }} />{shop.owner}</div>
                    <div><i className="fas fa-map-marker-alt" style={{ width: 16, marginRight: 8, color: "var(--text-dark)" }} />{shop.area}</div>
                    <div><i className="fas fa-phone" style={{ width: 16, marginRight: 8, color: "var(--text-dark)" }} />{shop.phone}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      );
    }

    if (currentView === "reports") {
      const currentReport = SALES_REPORT[reportPeriod];
      const maxValue = Math.max(...currentReport.values);
      const totalSales = currentReport.values.reduce((a, b) => a + b, 0);
      const avgSales = Math.round(totalSales / currentReport.values.length / 1000);
      const bestVal = Math.max(...currentReport.values);
      return (
        <div>
          <div className="customers-section">
            <div className="customers-header">
              <h2 className="section-title"><i className="fas fa-chart-bar" style={{ marginRight: 10 }} />Sales Reports</h2>
              <div style={{ display: "flex", gap: 10, background: "var(--dark)", padding: 6, borderRadius: 10, border: "1px solid var(--border)" }}>
                {(["daily", "weekly", "monthly"] as const).map((period) => (
                  <button key={period} type="button" onClick={() => setReportPeriod(period)} style={{ padding: "8px 16px", borderRadius: 8, border: "none", background: reportPeriod === period ? "var(--primary)" : "transparent", color: reportPeriod === period ? "white" : "var(--text)", cursor: "pointer", fontSize: 13, fontWeight: 600, textTransform: "capitalize" }}>{period}</button>
                ))}
              </div>
            </div>
            <div style={{ background: "var(--dark)", border: "1px solid var(--border)", borderRadius: 14, padding: 30, marginTop: 20 }}>
              <h3 style={{ fontSize: 18, fontWeight: 600, color: "var(--light)", marginBottom: 25, textTransform: "capitalize" }}>{reportPeriod} Sales Report</h3>
              <div style={{ position: "relative", height: 280, paddingLeft: 60, paddingBottom: 40 }}>
                {[100, 75, 50, 25, 0].map((pct, i) => (
                  <div key={i} style={{ position: "absolute", left: 0, right: 0, bottom: 40 + (pct / 100) * 240, display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 52, textAlign: "right", fontSize: 11, color: "var(--text-dark)", flexShrink: 0 }}>{pct === 0 ? "0" : "Rs." + Math.round((maxValue * pct) / 100 / 1000) + "k"}</div>
                    <div style={{ flex: 1, height: 1, background: "rgba(148,163,184,0.15)", borderTop: pct === 0 ? "2px solid var(--border)" : "1px dashed rgba(148,163,184,0.2)" }} />
                  </div>
                ))}
                <div style={{ position: "absolute", left: 60, right: 0, bottom: 40, height: 240, display: "flex", alignItems: "flex-end", justifyContent: "space-around", gap: 6 }}>
                  {currentReport.values.map((value, idx) => {
                    const height = Math.max(4, (value / maxValue) * 240);
                    return <div key={idx} style={{ flex: 1, maxWidth: 50, height, background: "linear-gradient(to top, var(--primary), var(--secondary))", borderRadius: "6px 6px 0 0" }} title={"Rs. " + value.toLocaleString()} />;
                  })}
                </div>
                <div style={{ position: "absolute", left: 60, right: 0, bottom: 0, height: 36, display: "flex", justifyContent: "space-around" }}>
                  {currentReport.labels.map((label, idx) => <div key={idx} style={{ flex: 1, textAlign: "center", fontSize: 12, color: "var(--text-dark)", fontWeight: 500, paddingTop: 8 }}>{label}</div>)}
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 20, marginTop: 25 }}>
                <div className="report-card" style={{ padding: 20, background: "var(--dark-light)", border: "1px solid var(--border)", borderRadius: 12 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}><div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(16,185,129,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--success)" }}><i className="fas fa-arrow-up" /></div><div><div style={{ fontSize: 12, color: "var(--text-dark)", marginBottom: 3 }}>Total Sales</div><div style={{ fontSize: 20, fontWeight: 700, color: "var(--light)" }}>Rs. {totalSales / 1000}k</div></div></div>
                </div>
                <div className="report-card" style={{ padding: 20, background: "var(--dark-light)", border: "1px solid var(--border)", borderRadius: 12 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}><div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(37,99,235,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--primary)" }}><i className="fas fa-chart-line" /></div><div><div style={{ fontSize: 12, color: "var(--text-dark)", marginBottom: 3 }}>Average</div><div style={{ fontSize: 20, fontWeight: 700, color: "var(--light)" }}>Rs. {avgSales}k</div></div></div>
                </div>
                <div className="report-card" style={{ padding: 20, background: "var(--dark-light)", border: "1px solid var(--border)", borderRadius: 12 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}><div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(245,158,11,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--warning)" }}><i className="fas fa-trophy" /></div><div><div style={{ fontSize: 12, color: "var(--text-dark)", marginBottom: 3 }}>Best Day</div><div style={{ fontSize: 20, fontWeight: 700, color: "var(--light)" }}>Rs. {bestVal / 1000}k</div></div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    const item = SALESMAN_NAV.find((n) => n.id === currentView);
    return (
      <div style={{ padding: "30px" }}>
        <h2 style={{ color: "var(--light)", marginBottom: "16px" }}><i className={`fas ${item?.icon}`} style={{ marginRight: "10px" }} />{item?.label}</h2>
      </div>
    );
  };

  return (
    <div className="sales-dashboard">
      {sidebarOpen && (
        <div
          className="sales-overlay active"
          onClick={toggleSidebar}
          onKeyDown={(e) => e.key === "Escape" && toggleSidebar()}
          role="button"
          tabIndex={0}
          aria-label="Close menu"
        />
      )}
      <aside className={`sales-sidebar ${sidebarOpen ? "active" : ""}`}>
        <div className="sales-sidebar-header">
          <div className="sales-sidebar-logo">
            <i className="fas fa-briefcase" />
            <h2>Menu</h2>
          </div>
          <button type="button" className="sales-user-info" onClick={() => setShowProfileModal(true)} style={{ background: "none", border: "none", cursor: "pointer", width: "100%", textAlign: "left", padding: 0 }}>
            <div className="sales-user-avatar">{userProfileImage ? <img src={userProfileImage} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" }} /> : "SM"}</div>
            <div className="sales-user-details">
              <h4>Salesman</h4>
              <p>Sales Executive</p>
            </div>
          </button>
        </div>
        <nav className="sales-nav-menu">
          <div className="sales-nav-section">
            <div className="sales-nav-section-title">Main</div>
            {SALESMAN_NAV.map((navItem) => (
              <Link
                key={navItem.id}
                href={paths.salesman.section(navItem.id)}
                className={`sales-nav-item ${currentView === navItem.id ? "active" : ""}`}
                onClick={() => setSidebarOpen(false)}
              >
                <i className={`fas ${navItem.icon}`} />
                <span>{navItem.label}</span>
              </Link>
            ))}
          </div>
        </nav>
        <button type="button" className="sales-logout-nav-item" onClick={handleLogout}>
          <i className="fas fa-sign-out-alt" />
          <span>Logout</span>
        </button>
      </aside>
      <main className="sales-main-content">
        <div className="sales-topbar">
          <div className="sales-topbar-left">
            <button type="button" className="sales-menu-toggle" onClick={toggleSidebar} aria-label="Menu">
              <i className="fas fa-bars" />
            </button>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <i className="fas fa-briefcase" style={{ fontSize: 24, color: "var(--primary)" }} />
              <h3>Smart Sales</h3>
            </div>
          </div>
          <div className="sales-topbar-right">
            <button type="button" className="sales-theme-toggle" onClick={toggleTheme} title="Toggle theme">
              <i className={`fas ${theme === "dark" ? "fa-sun" : "fa-moon"}`} />
            </button>
          </div>
        </div>
        <div className="sales-content-area">{renderContent()}</div>
      </main>

      {showOrderDetailModal && selectedOrder && (
        <div className="modal-overlay active" onClick={closeOrderDetails}>
          <div className="modal order-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title"><i className="fas fa-receipt" style={{ marginRight: 10 }} />Order Details</h2>
              <button type="button" className="modal-close" onClick={closeOrderDetails}><i className="fas fa-times" /></button>
            </div>
            <div className="modal-content">
              <div style={{ padding: 20, background: selectedOrder.status === "approved" ? "linear-gradient(135deg, var(--success), #059669)" : selectedOrder.status === "rejected" ? "linear-gradient(135deg, var(--danger), #dc2626)" : "linear-gradient(135deg, var(--warning), #d97706)", borderRadius: 12, marginBottom: 20, textAlign: "center" }}>
                <div style={{ fontSize: 48, marginBottom: 10 }}>{selectedOrder.status === "approved" ? "✅" : selectedOrder.status === "rejected" ? "❌" : "⏳"}</div>
                <div style={{ fontSize: 24, fontWeight: 700, color: "white", textTransform: "uppercase" }}>{selectedOrder.status}</div>
                <div style={{ fontSize: 14, color: "rgba(255,255,255,0.9)" }}>{selectedOrder.status === "approved" ? "Your order has been approved" : selectedOrder.status === "rejected" ? "Your order was rejected" : "Waiting for admin approval"}</div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 15, marginBottom: 20 }}>
                <div style={{ padding: 15, background: "var(--dark)", borderRadius: 10, border: "1px solid var(--border)" }}><div style={{ fontSize: 12, color: "var(--text-dark)", marginBottom: 5 }}>Order ID</div><div style={{ fontSize: 16, fontWeight: 700, color: "var(--primary)" }}>{selectedOrder.id}</div></div>
                <div style={{ padding: 15, background: "var(--dark)", borderRadius: 10, border: "1px solid var(--border)" }}><div style={{ fontSize: 12, color: "var(--text-dark)", marginBottom: 5 }}>Date</div><div style={{ fontSize: 14, fontWeight: 600, color: "var(--light)" }}>{selectedOrder.date}</div></div>
                <div style={{ padding: 15, background: "var(--dark)", borderRadius: 10, border: "1px solid var(--border)" }}><div style={{ fontSize: 12, color: "var(--text-dark)", marginBottom: 5 }}>Time</div><div style={{ fontSize: 14, fontWeight: 600, color: "var(--light)" }}>{selectedOrder.time}</div></div>
              </div>
              <div style={{ padding: 20, background: "var(--dark)", borderRadius: 12, marginBottom: 20, border: "1px solid var(--border)" }}>
                <div style={{ fontSize: 14, color: "var(--text-dark)", marginBottom: 10 }}>Customer Details</div>
                <div style={{ fontSize: 18, fontWeight: 600, color: "var(--light)", marginBottom: 5 }}>{selectedOrder.customer.shopName}</div>
                <div style={{ fontSize: 14, color: "var(--text)" }}>{selectedOrder.customer.name} • {selectedOrder.customer.area}</div>
              </div>
              <div style={{ padding: 20, background: "var(--dark)", borderRadius: 12, marginBottom: 20, border: "1px solid var(--border)" }}>
                <div style={{ fontSize: 16, fontWeight: 600, color: "var(--light)", marginBottom: 15 }}>Items ({selectedOrder.items.length})</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {selectedOrder.items.map((item, idx) => (
                    <div key={idx} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: 12, background: "var(--dark-lighter)", borderRadius: 8 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1 }}><span style={{ fontSize: 24 }}>{item.icon}</span><div><div style={{ fontSize: 15, fontWeight: 500, color: "var(--light)", marginBottom: 3 }}>{item.name}</div><div style={{ fontSize: 13, color: "var(--text-dark)" }}>{formatCurrency(item.price)} × {item.quantity}</div></div></div>
                      <div style={{ fontSize: 16, fontWeight: 700, color: "var(--primary)" }}>{formatCurrency(item.price * item.quantity)}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ padding: 20, background: "linear-gradient(135deg, var(--primary), var(--secondary))", borderRadius: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 18, fontWeight: 600, color: "white" }}>Total Amount</span>
                <span style={{ fontSize: 28, fontWeight: 700, color: "white" }}>{formatCurrency(selectedOrder.total)}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {showAddShopModal && (
        <div className="modal-overlay active" onClick={closeAddShopModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title"><i className="fas fa-store" style={{ marginRight: 10 }} />Add New Shop</h2>
              <button type="button" className="modal-close" onClick={closeAddShopModal}><i className="fas fa-times" /></button>
            </div>
            <div className="modal-content">
              <form onSubmit={addNewShop}>
                <div className="input-group"><label>Shop Name</label><input type="text" className="auth-input" placeholder="Enter shop name" value={newShop.name} onChange={(e) => setNewShop({ ...newShop, name: e.target.value })} style={{ paddingLeft: 16 }} /></div>
                <div className="input-group"><label>Owner Name</label><input type="text" className="auth-input" placeholder="Enter owner name" value={newShop.owner} onChange={(e) => setNewShop({ ...newShop, owner: e.target.value })} style={{ paddingLeft: 16 }} /></div>
                <div className="input-group"><label>Area</label><input type="text" className="auth-input" placeholder="Enter area" value={newShop.area} onChange={(e) => setNewShop({ ...newShop, area: e.target.value })} style={{ paddingLeft: 16 }} /></div>
                <div className="input-group"><label>Phone Number</label><input type="tel" className="auth-input" placeholder="Enter phone number" value={newShop.phone} onChange={(e) => setNewShop({ ...newShop, phone: e.target.value })} style={{ paddingLeft: 16 }} /></div>
                <button type="submit" className="auth-btn" style={{ marginTop: 10 }}><i className="fas fa-plus" style={{ marginRight: 8 }} />Add Shop</button>
              </form>
            </div>
          </div>
        </div>
      )}

      {showProfileModal && (
        <div className="modal-overlay active" onClick={() => setShowProfileModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title"><i className="fas fa-user-circle" style={{ marginRight: 10 }} />My Profile</h2>
              <button type="button" className="modal-close" onClick={() => setShowProfileModal(false)}><i className="fas fa-times" /></button>
            </div>
            <div className="modal-content">
              <div className="profile-picture-section" style={{ marginBottom: 20 }}>
                <div className="profile-picture-wrapper" style={{ position: "relative", display: "inline-block" }}>
                  <div className="profile-picture-preview" style={{ width: 100, height: 100, borderRadius: "50%", background: "var(--dark-lighter)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, fontWeight: 600, color: "var(--primary)" }}>
                    {userProfileImage ? <img src={userProfileImage} alt="Profile" style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }} /> : "SM"}
                  </div>
                  <label className="profile-picture-upload-btn" htmlFor="profile-image-input" style={{ position: "absolute", bottom: 0, right: 0, width: 36, height: 36, borderRadius: "50%", background: "var(--primary)", color: "white", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}><i className="fas fa-camera" /></label>
                  <input id="profile-image-input" type="file" accept="image/*" onChange={handleProfileImageChange} style={{ display: "none" }} />
                </div>
                {userProfileImage && <button type="button" className="profile-picture-btn" onClick={removeProfileImage} style={{ marginTop: 10, padding: "8px 16px", background: "var(--danger)", color: "white", border: "none", borderRadius: 8, cursor: "pointer" }}><i className="fas fa-trash" style={{ marginRight: 5 }} />Remove Photo</button>}
              </div>
              <div className="input-group"><label>Name</label><input type="text" className="auth-input" value="Salesman" readOnly style={{ paddingLeft: 16 }} /></div>
              <div className="input-group"><label>Role</label><input type="text" className="auth-input" value="Sales Executive" readOnly style={{ paddingLeft: 16 }} /></div>
              <div className="input-group"><label>Email</label><input type="email" className="auth-input" value="salesman@smartsales.com" readOnly style={{ paddingLeft: 16 }} /></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

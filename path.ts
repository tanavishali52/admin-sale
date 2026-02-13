/**
 * Central route paths – use these instead of hardcoded strings (COSMONYX style)
 */
export const paths = {
  home: "/",

  admin: {
    base: "/admin-panel",
    dashboard: "/admin-panel/dashboard",
    analytics: "/admin-panel/analytics",
    products: "/admin-panel/products",
    orders: "/admin-panel/orders",
    shops: "/admin-panel/shops",
    salesman: "/admin-panel/salesman",
    invoice: "/admin-panel/invoice",
    accounts: "/admin-panel/accounts",
    reports: "/admin-panel/reports",
    history: "/admin-panel/history",
    settings: "/admin-panel/settings",
    section: (id: string) => `/admin-panel/${id}` as const,
  },

  salesman: {
    base: "/salesman-panel",
    dashboard: "/salesman-panel/dashboard",
    customers: "/salesman-panel/customers",
    createOrder: "/salesman-panel/create-order",
    orders: "/salesman-panel/orders",
    products: "/salesman-panel/products",
    shops: "/salesman-panel/shops",
    reports: "/salesman-panel/reports",
    section: (id: string) => `/salesman-panel/${id}` as const,
  },

  auth: {
    adminLogin: "/admin-panel", // admin shows login in-panel
    salesmanLogin: "/salesman-panel", // salesman shows login in-panel
  },
} as const;

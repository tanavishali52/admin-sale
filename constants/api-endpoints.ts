/**
 * API endpoint paths – single source for backend URLs (used by RTK Query)
 */
export const apiEndpoints = {
  auth: {
    login: "/auth/login",
    salesmanLogin: "/auth/salesman/login",
    logout: "/auth/logout",
    me: "/auth/me",
  },
  orders: {
    list: "/orders",
    byId: (id: number) => `/orders/${id}`,
    status: (id: number) => `/orders/${id}/status`,
  },
  customers: {
    list: "/customers",
  },
  products: {
    list: "/products",
    byId: (id: number) => `/products/${id}`,
  },
  shops: {
    list: "/shops",
  },
  dashboard: {
    stats: "/dashboard/stats",
  },
} as const;

import { baseApi } from "./baseApi";
import { apiEndpoints } from "@/constants";

export type DashboardStats = {
  totalSales: number;
  totalOrders: number;
  productsSold?: number;
  pendingOrders: number;
  cancelledOrders?: number;
  netProfit?: number;
};

export const dashboardApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getDashboardStats: build.query<DashboardStats, { period?: "daily" | "weekly" | "monthly" } | void>({
      query: (params) => ({ url: apiEndpoints.dashboard.stats, params: params || {} }),
      providesTags: ["Dashboard"],
    }),
  }),
});

export const { useGetDashboardStatsQuery } = dashboardApi;

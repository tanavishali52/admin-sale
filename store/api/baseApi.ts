import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { config } from "@/config";

const baseUrl = config.API_URL || "";

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: baseUrl || "/api",
    prepareHeaders(headers, { getState }) {
      const state = getState() as { auth?: { token: string | null } };
      const token = state?.auth?.token;
      if (token) headers.set("Authorization", `Bearer ${token}`);
      headers.set("Content-Type", "application/json");
      return headers;
    },
  }),
  tagTypes: ["Auth", "Orders", "Customers", "Products", "Shops", "Salesmen", "Dashboard", "Transactions", "Notifications"],
  endpoints: () => ({}),
});

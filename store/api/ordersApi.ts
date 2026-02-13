import { baseApi } from "./baseApi";
import { apiEndpoints } from "@/constants";

export type OrderItem = { productName: string; quantity: number; price: number };
export type Order = {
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

export const ordersApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getOrders: build.query<Order[], { status?: string; search?: string } | void>({
      query: (params) => ({ url: apiEndpoints.orders.list, params: params || {} }),
      providesTags: (result) =>
        result ? [...result.map(({ id }) => ({ type: "Orders" as const, id })), "Orders"] : ["Orders"],
    }),
    getOrderById: build.query<Order, number>({
      query: (id) => apiEndpoints.orders.byId(id),
      providesTags: (_result, _err, id) => [{ type: "Orders", id }],
    }),
    createOrder: build.mutation<Order, Partial<Order>>({
      query: (body) => ({ url: apiEndpoints.orders.list, method: "POST", body }),
      invalidatesTags: ["Orders", "Dashboard"],
    }),
    updateOrderStatus: build.mutation<Order, { id: number; status: string }>({
      query: ({ id, status }) => ({ url: apiEndpoints.orders.status(id), method: "PATCH", body: { status } }),
      invalidatesTags: (_result, _err, { id }) => [{ type: "Orders", id }, "Orders", "Dashboard"],
    }),
  }),
});

export const { useGetOrdersQuery, useGetOrderByIdQuery, useCreateOrderMutation, useUpdateOrderStatusMutation } = ordersApi;

import { baseApi } from "./baseApi";
import { apiEndpoints } from "@/constants";

export type Shop = {
  id: number;
  name: string;
  owner: string;
  area: string;
  phone: string;
  status: string;
};

export const shopsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getShops: build.query<Shop[], { search?: string } | void>({
      query: (params) => ({ url: apiEndpoints.shops.list, params: params || {} }),
      providesTags: (result) =>
        result ? [...result.map(({ id }) => ({ type: "Shops" as const, id })), "Shops"] : ["Shops"],
    }),
    createShop: build.mutation<Shop, Partial<Shop>>({
      query: (body) => ({ url: apiEndpoints.shops.list, method: "POST", body }),
      invalidatesTags: ["Shops", "Customers"],
    }),
  }),
});

export const { useGetShopsQuery, useCreateShopMutation } = shopsApi;

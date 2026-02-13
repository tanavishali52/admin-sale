import { baseApi } from "./baseApi";
import { apiEndpoints } from "@/constants";

export type Customer = {
  id: number;
  name: string;
  shopName: string;
  area: string;
  phone: string;
  status: string;
};

export const customersApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getCustomers: build.query<Customer[], { search?: string } | void>({
      query: (params) => ({ url: apiEndpoints.customers.list, params: params || {} }),
      providesTags: (result) =>
        result ? [...result.map(({ id }) => ({ type: "Customers" as const, id })), "Customers"] : ["Customers"],
    }),
    createCustomer: build.mutation<Customer, Partial<Customer>>({
      query: (body) => ({ url: apiEndpoints.customers.list, method: "POST", body }),
      invalidatesTags: ["Customers"],
    }),
  }),
});

export const { useGetCustomersQuery, useCreateCustomerMutation } = customersApi;

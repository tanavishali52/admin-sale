import { baseApi } from "./baseApi";
import { apiEndpoints } from "@/constants";

export type Product = {
  id: number;
  name: string;
  category?: string;
  price: number;
  costPrice?: number;
  stock: number;
  barcode?: string;
  image?: string | null;
  status?: string;
};

export const productsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getProducts: build.query<Product[], { search?: string; category?: string } | void>({
      query: (params) => ({ url: apiEndpoints.products.list, params: params || {} }),
      providesTags: (result) =>
        result ? [...result.map(({ id }) => ({ type: "Products" as const, id })), "Products"] : ["Products"],
    }),
    getProductById: build.query<Product, number>({
      query: (id) => apiEndpoints.products.byId(id),
      providesTags: (_result, _err, id) => [{ type: "Products", id }],
    }),
    createProduct: build.mutation<Product, Partial<Product>>({
      query: (body) => ({ url: apiEndpoints.products.list, method: "POST", body }),
      invalidatesTags: ["Products"],
    }),
    updateProduct: build.mutation<Product, { id: number; data: Partial<Product> }>({
      query: ({ id, data }) => ({ url: apiEndpoints.products.byId(id), method: "PATCH", body: data }),
      invalidatesTags: (_result, _err, { id }) => [{ type: "Products", id }, "Products"],
    }),
    deleteProduct: build.mutation<void, number>({
      query: (id) => ({ url: apiEndpoints.products.byId(id), method: "DELETE" }),
      invalidatesTags: ["Products"],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetProductByIdQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = productsApi;

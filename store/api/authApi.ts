import { baseApi } from "./baseApi";
import { apiEndpoints } from "@/constants";

export type LoginRequest = { username: string; password: string };
export type LoginResponse = { token?: string; user?: { id: string; name: string; role: string }; message?: string };

export const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    login: build.mutation<LoginResponse, LoginRequest>({
      query: (body) => ({ url: apiEndpoints.auth.login, method: "POST", body }),
      invalidatesTags: ["Auth"],
    }),
    loginSalesman: build.mutation<LoginResponse, LoginRequest>({
      query: (body) => ({ url: apiEndpoints.auth.salesmanLogin, method: "POST", body }),
      invalidatesTags: ["Auth"],
    }),
    logout: build.mutation<void, void>({
      query: () => ({ url: apiEndpoints.auth.logout, method: "POST" }),
      invalidatesTags: ["Auth"],
    }),
    getMe: build.query<{ id: string; name: string; role: string }, void>({
      query: () => apiEndpoints.auth.me,
      providesTags: ["Auth"],
    }),
  }),
});

export const { useLoginMutation, useLoginSalesmanMutation, useLogoutMutation, useGetMeQuery } = authApi;

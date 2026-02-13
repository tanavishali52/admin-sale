import { createSlice } from "@reduxjs/toolkit";

type AuthState = {
  token: string | null;
  user: { id: string; name: string; role: string } | null;
};

const initialState: AuthState = {
  token: typeof window !== "undefined" ? localStorage.getItem("sales_auth_token") : null,
  user: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action: { payload: { token: string; user?: AuthState["user"] } }) => {
      state.token = action.payload.token;
      state.user = action.payload.user ?? state.user;
      if (typeof window !== "undefined" && action.payload.token) {
        localStorage.setItem("sales_auth_token", action.payload.token);
      }
    },
    clearCredentials: (state) => {
      state.token = null;
      state.user = null;
      if (typeof window !== "undefined") localStorage.removeItem("sales_auth_token");
    },
  },
});

export const { setCredentials, clearCredentials } = authSlice.actions;
export default authSlice.reducer;

import { createSlice } from "@reduxjs/toolkit";

const shopFromStorage = JSON.parse(localStorage.getItem("shop")) || {};
const accessTokenFromStorage = localStorage.getItem("accessToken") || "";
const isAuthenticatedFromStorage = !!accessTokenFromStorage;

const initialState = {
  shop: shopFromStorage,
  isAuthenticated: isAuthenticatedFromStorage,
  accessToken: accessTokenFromStorage,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      const { shop, accessToken } = action.payload;

      state.shop = shop;
      state.isAuthenticated = true;
      state.accessToken = accessToken;

      localStorage.setItem("shop", JSON.stringify(shop));
      localStorage.setItem("accessToken", accessToken);
    },
    logout: (state) => {
      state.user = {};
      state.isAuthenticated = false;
      state.accessToken = "";

      localStorage.removeItem("shop");
      localStorage.removeItem("accessToken");
    },
  },
});

export const { login, logout, updateUser } = authSlice.actions;

export default authSlice.reducer;
import { createSlice } from "@reduxjs/toolkit";

const savedUser = localStorage.getItem("currentUser");

const initialState = {
  isLoggedIn: Boolean(savedUser),
  currentUser: savedUser ? JSON.parse(savedUser) : null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    ON_LOGIN: (state, action) => {
      state.isLoggedIn = true;
      state.currentUser = action.payload;
    },

    ON_LOGOUT: (state) => {
      state.isLoggedIn = false;
      state.currentUser = null;

      // Xóa dữ liệu người dùng hiện tại
      localStorage.removeItem("currentUser");
    },
  },
});

export const { ON_LOGIN, ON_LOGOUT } = authSlice.actions;

export default authSlice.reducer;

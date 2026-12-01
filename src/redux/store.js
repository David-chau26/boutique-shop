import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./slices/authSlice";
import cartReducer from "./slices/cartSlice";
import popupReducer from "./slices/popupSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    popup: popupReducer,
  },
});

export default store;

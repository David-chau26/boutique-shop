import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isOpen: false,
  product: null,
};

const popupSlice = createSlice({
  name: "popup",
  initialState,

  reducers: {
    openPopup: (state, action) => {
      state.isOpen = true;
      state.product = action.payload;
    },

    closePopup: (state) => {
      state.isOpen = false;
      state.product = null;
    },
  },
});

export const { openPopup, closePopup } = popupSlice.actions;

export default popupSlice.reducer;

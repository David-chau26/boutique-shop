import { createSlice } from "@reduxjs/toolkit";

// Lấy ID sản phẩm
const getProductId = (item) => {
  const rawId = item?.product?._id ?? item?._id;

  if (typeof rawId === "object") {
    return rawId?.$oid ?? null;
  }

  return rawId ?? null;
};

// Tạo key LocalStorage riêng cho user
const getCartKey = (email) => {
  return `cart_${email}`;
};

// Đọc giỏ hàng của user
const loadCartFromStorage = (email) => {
  if (!email) return [];

  try {
    const savedCart = localStorage.getItem(getCartKey(email));

    if (!savedCart) return [];

    const cartItems = JSON.parse(savedCart);

    return Array.isArray(cartItems) ? cartItems : [];
  } catch (error) {
    console.error("Không thể đọc giỏ hàng:", error);
    return [];
  }
};

// Lấy email user đang đăng nhập
const getCurrentUserEmail = () => {
  try {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    return currentUser?.email || null;
  } catch (error) {
    return null;
  }
};

const initialUserEmail = getCurrentUserEmail();

const initialState = {
  items: loadCartFromStorage(initialUserEmail),
  userEmail: initialUserEmail,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,

  reducers: {
    // Nạp giỏ hàng của user
    loadUserCart: (state, action) => {
      const email = action.payload;

      state.userEmail = email;
      state.items = loadCartFromStorage(email);
    },

    // Thêm sản phẩm
    addToCart: (state, action) => {
      const { product, quantity = 1 } = action.payload;

      if (!state.userEmail) {
        return;
      }

      const productId = getProductId(product);

      if (!productId) {
        console.error("Sản phẩm không có ID:", product);
        return;
      }

      const existingItem = state.items.find(
        (item) => getProductId(item) === productId,
      );

      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        state.items.push({
          ...product,
          quantity,
        });
      }

      localStorage.setItem(
        getCartKey(state.userEmail),
        JSON.stringify(state.items),
      );
    },

    // Cập nhật số lượng
    updateQuantity: (state, action) => {
      const { productId, quantity } = action.payload;

      if (!state.userEmail) {
        return;
      }

      const existingItem = state.items.find(
        (item) => getProductId(item) === productId,
      );

      if (!existingItem) {
        return;
      }

      existingItem.quantity = Math.max(1, Number(quantity) || 1);

      localStorage.setItem(
        getCartKey(state.userEmail),
        JSON.stringify(state.items),
      );
    },

    // Xóa sản phẩm
    removeFromCart: (state, action) => {
      const productId = action.payload;

      if (!state.userEmail) {
        return;
      }

      state.items = state.items.filter(
        (item) => getProductId(item) !== productId,
      );

      localStorage.setItem(
        getCartKey(state.userEmail),
        JSON.stringify(state.items),
      );
    },

    // Xóa giỏ hàng sau khi đặt hàng thành công
    // Đồng thời cập nhật LocalStorage của user
    clearCart: (state) => {
      state.items = [];

      if (state.userEmail) {
        localStorage.setItem(getCartKey(state.userEmail), JSON.stringify([]));
      }
    },

    // Xóa giỏ hàng khỏi Redux khi Logout
    // Không xóa dữ liệu LocalStorage
    clearCartState: (state) => {
      state.items = [];
      state.userEmail = null;
    },
  },
});

// Export actions
export const {
  loadUserCart,
  addToCart,
  updateQuantity,
  removeFromCart,
  clearCart,
  clearCartState,
} = cartSlice.actions;

export default cartSlice.reducer;

import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { updateQuantity, removeFromCart } from "../redux/slices/cartSlice";

import classes from "./CartPage.module.css";

const CartPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.items);

  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);

  // Khi Logout, không hiển thị giỏ hàng
  const displayedCartItems = isLoggedIn ? cartItems : [];

  // Lấy ID sản phẩm
  const getProductId = (item) => {
    const rawId = item?.product?._id ?? item?._id;

    if (typeof rawId === "object") {
      return rawId?.$oid ?? null;
    }

    return rawId ?? null;
  };

  // Lấy thông tin sản phẩm
  const getProduct = (item) => {
    return item?.product || item;
  };

  // Định dạng tiền
  const formatCurrency = (price) => {
    return Number(price || 0).toLocaleString("vi-VN");
  };

  // Tổng tiền
  const totalPrice = displayedCartItems.reduce((total, item) => {
    const product = getProduct(item);

    const quantity = Math.max(1, Number(item?.quantity) || 1);

    return total + Number(product?.price || 0) * quantity;
  }, 0);

  // Tăng số lượng
  const handleIncrease = (item) => {
    const productId = getProductId(item);

    const currentQuantity = Math.max(1, Number(item?.quantity) || 1);

    if (!productId) return;

    dispatch(
      updateQuantity({
        productId,
        quantity: currentQuantity + 1,
      }),
    );
  };

  // Giảm số lượng
  const handleDecrease = (item) => {
    const productId = getProductId(item);

    const currentQuantity = Math.max(1, Number(item?.quantity) || 1);

    if (!productId || currentQuantity <= 1) {
      return;
    }

    dispatch(
      updateQuantity({
        productId,
        quantity: currentQuantity - 1,
      }),
    );
  };

  // Xóa sản phẩm
  const handleRemove = (item) => {
    const productId = getProductId(item);

    if (!productId) return;

    dispatch(removeFromCart(productId));
  };

  return (
    <main className={classes.cartPage}>
      {/* Banner */}
      <section className={classes.pageBanner}>
        <h1>CART</h1>
        <span>CART</span>
      </section>

      {/* Nội dung */}
      <section className={classes.cartSection}>
        <h2>SHOPPING CART</h2>

        <div className={classes.cartLayout}>
          {/* Danh sách sản phẩm */}
          <div className={classes.cartContent}>
            {!isLoggedIn ? (
              <div className={classes.emptyCart}>
                <p>Please login to view your cart.</p>

                <Link to="/login">Login</Link>
              </div>
            ) : displayedCartItems.length === 0 ? (
              <div className={classes.emptyCart}>
                <p>Your cart is empty.</p>

                <Link to="/shop">Continue shopping</Link>
              </div>
            ) : (
              <>
                {/* Header bảng */}
                <div className={classes.tableHeader}>
                  <span>IMAGE</span>
                  <span>PRODUCT</span>
                  <span>PRICE</span>
                  <span>QUANTITY</span>
                  <span>TOTAL</span>
                  <span>REMOVE</span>
                </div>

                {/* Danh sách */}
                {displayedCartItems.map((item, index) => {
                  const product = getProduct(item);
                  const productId = getProductId(item);

                  const quantity = Math.max(1, Number(item?.quantity) || 1);

                  const itemTotal = Number(product?.price || 0) * quantity;

                  return (
                    <div className={classes.cartItem} key={productId || index}>
                      {/* Hình ảnh */}
                      <div className={classes.imageColumn}>
                        <img
                          src={product?.img1}
                          alt={product?.name || "Product"}
                        />
                      </div>

                      {/* Tên */}
                      <div className={classes.productColumn}>
                        <p>{product?.name}</p>
                      </div>

                      {/* Giá */}
                      <div className={classes.priceColumn}>
                        <p>{formatCurrency(product?.price)}</p>

                        <span>VND</span>
                      </div>

                      {/* Số lượng */}
                      <div className={classes.quantityColumn}>
                        <button
                          type="button"
                          onClick={() => handleDecrease(item)}
                          disabled={quantity <= 1}
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>

                        <span>{quantity}</span>

                        <button
                          type="button"
                          onClick={() => handleIncrease(item)}
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>

                      {/* Tổng */}
                      <div className={classes.totalColumn}>
                        <p>{formatCurrency(itemTotal)}</p>

                        <span>VND</span>
                      </div>

                      {/* Xóa */}
                      <div className={classes.removeColumn}>
                        <button
                          type="button"
                          onClick={() => handleRemove(item)}
                          aria-label={`Remove ${product?.name || "product"}`}
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  );
                })}

                {/* Nút điều hướng */}
                <div className={classes.cartActions}>
                  <button
                    type="button"
                    className={classes.continueButton}
                    onClick={() => navigate("/shop")}
                  >
                    ← Continue shopping
                  </button>

                  <button
                    type="button"
                    className={classes.checkoutButton}
                    onClick={() => navigate("/checkout")}
                  >
                    Proceed to checkout →
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Tổng giỏ hàng */}
          <aside className={classes.cartSummary}>
            <h3>CART TOTAL</h3>

            <div className={classes.summaryRow}>
              <span>SUBTOTAL</span>

              <span>{formatCurrency(totalPrice)} VND</span>
            </div>

            <div className={classes.summaryRow}>
              <strong>TOTAL</strong>

              <strong>{formatCurrency(totalPrice)} VND</strong>
            </div>

            {/* Coupon */}
            <div className={classes.coupon}>
              <input type="text" placeholder="Enter your coupon" />

              <button type="button">🎁 Apply coupon</button>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
};

export default CartPage;

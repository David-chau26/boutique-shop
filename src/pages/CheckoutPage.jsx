import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { clearCart } from "../redux/slices/cartSlice";
import classes from "./CheckoutPage.module.css";

const CheckoutPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Lấy dữ liệu từ Redux
  const isLoggedIn = useSelector(
    (state) => state.auth.isLoggedIn
  );

  const currentUser = useSelector(
    (state) => state.auth.currentUser
  );

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  // Form thông tin khách hàng
  const [formData, setFormData] = useState({
    fullName: currentUser?.fullName || "",
    email: currentUser?.email || "",
    phone: "",
    address: "",
  });

  // Lấy thông tin sản phẩm
  const getProduct = (item) => {
    return item?.product || item;
  };

  // Lấy ID sản phẩm
  const getProductId = (item) => {
    const product = getProduct(item);
    const rawId = product?._id;

    if (typeof rawId === "object") {
      return rawId?.$oid || "";
    }

    return rawId || product?.id || "";
  };

  // Lấy giá sản phẩm
  const getItemPrice = (item) => {
    const product = getProduct(item);
    const rawPrice = product?.price;

    if (typeof rawPrice === "object") {
      return Number(
        rawPrice?.$numberInt ??
        rawPrice?.$numberDouble ??
        rawPrice?.$numberDecimal ??
        0
      );
    }

    return Number(rawPrice) || 0;
  };

  // Định dạng tiền Việt Nam
  const formatCurrency = (price) => {
    return `${Number(price).toLocaleString("vi-VN")} VND`;
  };

  // Tính tổng tiền
  const totalPrice = cartItems.reduce((total, item) => {
    const price = getItemPrice(item);
    const quantity = Number(item.quantity) || 1;

    return total + price * quantity;
  }, 0);

  // Xử lý thay đổi input
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  // Xử lý đặt hàng
  const handleSubmit = (event) => {
    event.preventDefault();

    // Kiểm tra đăng nhập
    if (!isLoggedIn) {
      alert("Please login before placing your order!");
      navigate("/login");
      return;
    }

    // Kiểm tra giỏ hàng
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      navigate("/cart");
      return;
    }

    const { fullName, email, phone, address } = formData;

    // Kiểm tra thông tin
    if (
      !fullName.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !address.trim()
    ) {
      alert("Please fill in all billing details!");
      return;
    }

    // Tạo đơn hàng
    const newOrder = {
      id: Date.now(),
      userEmail: currentUser?.email || email,
      customer: {
        fullName,
        email,
        phone,
        address,
      },
      items: cartItems,
      totalPrice,
      createdAt: new Date().toISOString(),
      status: "Pending",
    };

    // Lấy danh sách đơn hàng cũ
    let previousOrders = [];

    try {
      previousOrders = JSON.parse(
        localStorage.getItem("orders") || "[]"
      );

      if (!Array.isArray(previousOrders)) {
        previousOrders = [];
      }
    } catch (error) {
      console.error("Cannot read orders:", error);
    }

    // Lưu đơn hàng mới
    localStorage.setItem(
      "orders",
      JSON.stringify([...previousOrders, newOrder])
    );

    // Xóa giỏ hàng
    dispatch(clearCart());

    alert("Your order has been placed successfully!");

    // Quay về trang chủ
    navigate("/");
  };

  return (
    <div className={classes.checkoutPage}>
      {/* ================= BANNER ================= */}
      <div className={classes.banner}>
        <h1>CHECKOUT</h1>

        <div className={classes.breadcrumb}>
          <Link to="/">HOME</Link>
          <span>/</span>
          <Link to="/cart">CART</Link>
          <span>/</span>
          <span className={classes.current}>
            CHECKOUT
          </span>
        </div>
      </div>

      {/* ================= CHECKOUT CONTENT ================= */}
      <div className={classes.checkoutContainer}>
        {/* BILLING DETAILS */}
        <section className={classes.billingSection}>
          <h2>BILLING DETAILS</h2>

          <form onSubmit={handleSubmit}>
            {/* Full Name */}
            <div className={classes.formGroup}>
              <label htmlFor="fullName">
                FULL NAME:
              </label>

              <input
                id="fullName"
                type="text"
                name="fullName"
                placeholder="Enter Your Full Name Here!"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            {/* Email */}
            <div className={classes.formGroup}>
              <label htmlFor="email">
                EMAIL:
              </label>

              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter Your Email Here!"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            {/* Phone */}
            <div className={classes.formGroup}>
              <label htmlFor="phone">
                PHONE NUMBER:
              </label>

              <input
                id="phone"
                type="tel"
                name="phone"
                placeholder="Enter Your Phone Number Here!"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            {/* Address */}
            <div className={classes.formGroup}>
              <label htmlFor="address">
                ADDRESS:
              </label>

              <input
                id="address"
                type="text"
                name="address"
                placeholder="Enter Your Address Here!"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>

            {/* Place Order */}
            <button
              type="submit"
              className={classes.placeOrderButton}
            >
              Place order
            </button>
          </form>
        </section>

        {/* YOUR ORDER */}
        <section className={classes.orderSection}>
          <h2>YOUR ORDER</h2>

          {cartItems.length === 0 ? (
            <p className={classes.emptyMessage}>
              Your cart is empty.
            </p>
          ) : (
            <>
              <div className={classes.orderItems}>
                {cartItems.map((item, index) => {
                  const product = getProduct(item);
                  const productId = getProductId(item);
                  const price = getItemPrice(item);
                  const quantity =
                    Number(item.quantity) || 1;

                  return (
                    <div
                      className={classes.orderItem}
                      key={productId || index}
                    >
                      <span className={classes.productName}>
                        {product.name} x {quantity}
                      </span>

                      <span className={classes.productPrice}>
                        {formatCurrency(price * quantity)}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* TOTAL */}
              <div className={classes.totalRow}>
                <span>TOTAL</span>

                <span className={classes.totalPrice}>
                  {formatCurrency(totalPrice)}
                </span>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
};

export default CheckoutPage;
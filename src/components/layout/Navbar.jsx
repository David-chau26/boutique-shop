
import { NavLink, Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { ON_LOGOUT } from "../../redux/slices/authSlice";
import { clearCartState } from "../../redux/slices/cartSlice";

import classes from "./Navbar.module.css";

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const isLoggedIn = useSelector(
    (state) => state.auth.isLoggedIn
  );

  const currentUser = useSelector(
    (state) => state.auth.currentUser
  );

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  // Tổng số lượng sản phẩm
  const cartQuantity = cartItems.reduce(
    (total, item) => {
      return total + (Number(item.quantity) || 1);
    },
    0
  );

  // Class NavLink đang được chọn
  const getNavLinkClass = ({ isActive }) => {
    return isActive
      ? `${classes.navLink} ${classes.active}`
      : classes.navLink;
  };

  // Logout
  const handleLogout = () => {
    // Đăng xuất khỏi Redux
    dispatch(ON_LOGOUT());

    // Xóa cart khỏi Redux
    // Không xóa cart_user@email trong LocalStorage
    dispatch(clearCartState());

    // Xóa user hiện tại
    localStorage.removeItem("currentUser");

    navigate("/");
  };

  return (
    <header className={classes.navbar}>
      <div className={classes.container}>
        {/* Menu bên trái */}
        <nav className={classes.leftMenu}>
          <NavLink
            to="/"
            className={getNavLinkClass}
          >
            HOME
          </NavLink>

          <NavLink
            to="/shop"
            className={getNavLinkClass}
          >
            SHOP
          </NavLink>
        </nav>

        {/* Logo */}
        <Link
          to="/"
          className={classes.logo}
        >
          BOUTIQUE
        </Link>

        {/* Menu bên phải */}
        <nav className={classes.rightMenu}>
          <Link
            to="/cart"
            className={classes.rightLink}
          >
            <span className={classes.icon}>
              🛒
            </span>

            CART ({isLoggedIn ? cartQuantity : 0})
          </Link>

          {isLoggedIn ? (
            <>
              <span className={classes.userName}>
                {currentUser?.name ||
                  currentUser?.email ||
                  "User"}
              </span>

              <button
                type="button"
                className={classes.logout}
                onClick={handleLogout}
              >
                LOGOUT
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className={classes.rightLink}
            >
              LOGIN
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
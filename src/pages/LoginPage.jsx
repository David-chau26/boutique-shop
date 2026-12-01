
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import { ON_LOGIN } from "../redux/slices/authSlice";
import { loadUserCart } from "../redux/slices/cartSlice";

import classes from "./LoginPage.module.css";

const LoginPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail || !password) {
      alert("Please enter email and password!");
      return;
    }

    const users = JSON.parse(
      localStorage.getItem("users") || "[]"
    );

    const user = users.find(
      (item) =>
        item.email?.toLowerCase() === normalizedEmail &&
        item.password === password
    );

    if (!user) {
      alert("Email or password is incorrect!");
      return;
    }

    // Lưu user hiện tại
    localStorage.setItem(
      "currentUser",
      JSON.stringify(user)
    );

    // Cập nhật trạng thái đăng nhập
    dispatch(ON_LOGIN(user));

    // Nạp giỏ hàng riêng của user
    dispatch(loadUserCart(user.email));

    alert("Login successfully!");

    navigate("/");
  };

  return (
    <main className={classes.loginPage}>
      <section className={classes.loginContainer}>
        <h1>LOGIN</h1>

        <form
          className={classes.loginForm}
          onSubmit={handleSubmit}
        >
          <div className={classes.formGroup}>
            <label htmlFor="email">
              Email
            </label>

            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) =>
                setEmail(event.target.value)
              }
              required
            />
          </div>

          <div className={classes.formGroup}>
            <label htmlFor="password">
              Password
            </label>

            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) =>
                setPassword(event.target.value)
              }
              required
            />
          </div>

          <button
            type="submit"
            className={classes.loginButton}
          >
            LOGIN
          </button>
        </form>

        <p className={classes.registerText}>
          Don't have an account?{" "}
          <Link to="/register">
            Register
          </Link>
        </p>
      </section>
    </main>
  );
};

export default LoginPage;
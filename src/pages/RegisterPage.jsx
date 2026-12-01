import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import classes from "./RegisterPage.module.css";

const RegisterPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    phone: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const { fullName, email, password, phone } = formData;

    // 1. Validate các trường dữ liệu
    if (
      !fullName.trim() ||
      !email.trim() ||
      !password.trim() ||
      !phone.trim()
    ) {
      alert("Please fill in all fields!");
      return;
    }

    // Kiểm tra Password phải nhiều hơn 8 ký tự
    if (password.length <= 8) {
      alert("Password must be more than 8 characters!");
      return;
    }

    // 2. Lấy danh sách người dùng từ localStorage
    const userArr = JSON.parse(localStorage.getItem("users") || "[]");

    // 3. Kiểm tra Email đã tồn tại
    const existingUser = userArr.find(
      (user) => user.email.toLowerCase() === email.trim().toLowerCase(),
    );

    if (existingUser) {
      alert("Email already exists!");
      return;
    }

    // 4. Tạo tài khoản mới
    const newUser = {
      id: Date.now().toString(),
      fullName: fullName.trim(),
      email: email.trim(),
      password,
      phone: phone.trim(),
    };

    // 5. Cập nhật danh sách người dùng
    const updatedUserArr = [...userArr, newUser];

    localStorage.setItem("users", JSON.stringify(updatedUserArr));

    // 6. Thông báo và chuyển sang Login
    alert("Registration successful!");

    navigate("/login");
  };

  return (
    <main className={classes.registerPage}>
      <div className={classes.registerContainer}>
        <h1>Sign Up</h1>

        <form className={classes.form} onSubmit={handleSubmit}>
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
          />

          <button type="submit">SIGN UP</button>
        </form>

        <p className={classes.loginText}>
          Login? <Link to="/login">Click</Link>
        </p>
      </div>
    </main>
  );
};

export default RegisterPage;

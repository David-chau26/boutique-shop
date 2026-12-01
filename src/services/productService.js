import { API_URL } from "./api";

// goi api de lay du lieu san pham
export const getProducts = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Không thể lấy dữ liệu sản phẩm");
  }

  const data = await response.json();

  console.log("Products API:", data);

  return data;
};


import { useEffect, useState } from "react";

import { useNavigate, useParams } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";

import { getProducts } from "../services/productService";

import { addToCart } from "../redux/slices/cartSlice";

import classes from "./ProductDetailPage.module.css";

const ProductDetailPage = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Lấy trạng thái đăng nhập
  const isLoggedIn = useSelector(
    (state) => state.auth.isLoggedIn
  );

  const [product, setProduct] = useState(null);
  const [products, setProducts] = useState([]);
  const [selectedImage, setSelectedImage] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  // Lấy dữ liệu sản phẩm
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();

        setProducts(data);

        const foundProduct = data.find(
          (item) => item?._id?.$oid === productId
        );

        setProduct(foundProduct);

        if (foundProduct) {
          setSelectedImage(foundProduct.img1);
        }
      } catch (error) {
        console.error("Cannot fetch product:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [productId]);

  // Trạng thái Loading
  if (loading) {
    return (
      <p className={classes.message}>
        Loading...
      </p>
    );
  }

  // Không tìm thấy sản phẩm
  if (!product) {
    return (
      <div className={classes.message}>
        <h2>Product not found</h2>

        <button
          type="button"
          onClick={() => navigate("/shop")}
        >
          Back to shop
        </button>
      </div>
    );
  }

  // Danh sách hình ảnh sản phẩm
  const images = [
    product.img1,
    product.img2,
    product.img3,
    product.img4,
  ].filter(Boolean);

  // Sản phẩm liên quan
  const relatedProducts = products
    .filter(
      (item) =>
        item.category === product.category &&
        item?._id?.$oid !== productId
    )
    .slice(0, 4);

  // Giảm số lượng
  const handleDecrease = () => {
    setQuantity((prevQuantity) =>
      Math.max(1, prevQuantity - 1)
    );
  };

  // Tăng số lượng
  const handleIncrease = () => {
    setQuantity((prevQuantity) => prevQuantity + 1);
  };

  // Thêm sản phẩm vào giỏ hàng
  const handleAddToCart = () => {
    // Kiểm tra đăng nhập trước tiên
    if (!isLoggedIn) {
      alert(
        "Please login before adding products to your cart!"
      );

      navigate("/login");
      return;
    }

    // Kiểm tra sản phẩm
    if (!product) {
      alert("Product not found!");
      return;
    }

    // Thêm sản phẩm khi đã đăng nhập
    dispatch(
      addToCart({
        product,
        quantity,
      })
    );

    alert("Product added to cart successfully!");
  };

  return (
    <main className={classes.detailPage}>
      {/* Khu vực thông tin sản phẩm */}
      <section className={classes.productOverview}>
        {/* Hình ảnh sản phẩm */}
        <div className={classes.imageGallery}>
          <div className={classes.thumbnailList}>
            {images.map((image, index) => (
              <button
                type="button"
                key={`${image}-${index}`}
                className={`${classes.thumbnail} ${
                  selectedImage === image
                    ? classes.activeThumbnail
                    : ""
                }`}
                onClick={() => setSelectedImage(image)}
              >
                <img
                  src={image}
                  alt={`${product.name} ${index + 1}`}
                />
              </button>
            ))}
          </div>

          <div className={classes.mainImageWrapper}>
            <img
              src={selectedImage}
              alt={product.name}
              className={classes.mainImage}
            />
          </div>
        </div>

        {/* Thông tin sản phẩm */}
        <div className={classes.productInfo}>
          <h1>{product.name}</h1>

          <p className={classes.price}>
            {Number(product.price).toLocaleString("vi-VN")} VND
          </p>

          <p className={classes.description}>
            {product.short_desc ||
              product.description ||
              "No description available."}
          </p>

          <p className={classes.category}>
            <strong>CATEGORY:</strong> {product.category}
          </p>

          {/* Số lượng và giỏ hàng */}
          <div className={classes.cartActions}>
            <div className={classes.quantityControl}>
              <span>QUANTITY</span>

              <button
                type="button"
                onClick={handleDecrease}
                disabled={quantity <= 1}
              >
                ‹
              </button>

              <strong>{quantity}</strong>

              <button
                type="button"
                onClick={handleIncrease}
              >
                ›
              </button>
            </div>

            <button
              type="button"
              className={classes.addButton}
              onClick={handleAddToCart}
            >
              Add to cart
            </button>
          </div>
        </div>
      </section>

      {/* Mô tả chi tiết */}
      <section className={classes.descriptionSection}>
        <button
          type="button"
          className={classes.descriptionTitle}
        >
          DESCRIPTION
        </button>

        <h2>PRODUCT DESCRIPTION</h2>

        <p>
          {product.long_desc ||
            product.long_description ||
            product.description ||
            "No detailed description available."}
        </p>
      </section>

      {/* Sản phẩm liên quan */}
      <section className={classes.relatedSection}>
        <h2>RELATED PRODUCTS</h2>

        <div className={classes.relatedGrid}>
          {relatedProducts.map((relatedProduct) => (
            <article
              key={relatedProduct?._id?.$oid}
              className={classes.relatedCard}
              onClick={() =>
                navigate(
                  `/detail/${relatedProduct?._id?.$oid}`
                )
              }
            >
              <img
                src={relatedProduct.img1}
                alt={relatedProduct.name}
              />

              <h3>{relatedProduct.name}</h3>

              <p>
                {Number(
                  relatedProduct.price
                ).toLocaleString("vi-VN")}{" "}
                VND
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};

export default ProductDetailPage;
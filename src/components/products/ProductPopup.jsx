import { useDispatch, useSelector } from "react-redux";
import { closePopup } from "../../redux/slices/popupSlice";
import { useNavigate } from "react-router-dom";
//khai bao style cho giao dien
import classes from "./ProductPopup.module.css";

const ProductPopup = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isOpen, product } = useSelector((state) => state.popup);

  // Không hiển thị nếu popup đóng
  // hoặc chưa có sản phẩm
  if (!isOpen || !product) {
    return null;
  }

  const productId = product._id.$oid;

  const handleClosePopup = () => {
    dispatch(closePopup());
  };

  const handleViewDetail = () => {
    // Đóng popup
    dispatch(closePopup());

    // Chuyển đến trang chi tiết
    navigate(`/detail/${productId}`);
  };

  return (
    <div className={classes.overlay}>
      <div className={classes.popup}>
        <button className={classes.closeButton} onClick={handleClosePopup}>
          ×
        </button>

        <div className={classes.imageWrapper}>
          <img
            src={product.img1}
            alt={product.name}
            className={classes.image}
          />
        </div>

        <div className={classes.content}>
          <h3>{product.name}</h3>

          <p className={classes.price}>
            {Number(product.price).toLocaleString("vi-VN")} VND
          </p>

          <p className={classes.description}>{product.short_desc}</p>

          <button className={classes.detailButton} onClick={handleViewDetail}>
            <i className="bi bi-cart-fill me-1"></i>
            View Detail
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductPopup;

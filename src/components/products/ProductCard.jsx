import { useDispatch } from "react-redux";
import { openPopup } from "../../redux/slices/popupSlice";
import { useNavigate } from "react-router-dom";

import classes from "./ProductCard.module.css";

const ProductCard = ({ product, directToDetail = false }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const productId = product._id.$oid;

  const handleImageClick = () => {
    if (directToDetail) {
      // Đi thẳng đến trang chi tiết
      navigate(`/detail/${productId}`);
    } else {
      // Mở popup
      dispatch(openPopup(product));
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleImageClick();
    }
  };

  return (
    <article className={classes.productCard}>
      {/* Hình ảnh sản phẩm */}
      <div
        className={classes.productImageWrapper}
        onClick={handleImageClick}
        onKeyDown={handleKeyDown} //khi nguoi dung an tab... sau do enter hoac spacebar
        role="button"
        tabIndex={0}
      >
        <img
          src={product.img1}
          alt={product.name}
          className={classes.productImage}
        />
      </div>

      {/* Thông tin sản phẩm */}
      <div className={classes.productInfo}>
        <h6 className={classes.productName}>{product.name}</h6>

        <p className={classes.productPrice}>
          {Number(product.price).toLocaleString("vi-VN")} VND
        </p>
      </div>
    </article>
  );
};

export default ProductCard;

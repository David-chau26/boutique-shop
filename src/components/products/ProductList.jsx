import ProductCard from "./ProductCard";
import classes from "./ProductList.module.css";

const ProductList = ({ products, directToDetail = false }) => {
  return (
    <div className={classes.productGrid}>
      {products.map((product) => (
        <ProductCard
          key={product._id.$oid}
          product={product}
          directToDetail={directToDetail}
        />
      ))}
    </div>
  );
};

export default ProductList;

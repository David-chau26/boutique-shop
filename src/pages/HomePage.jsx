import { useEffect, useState } from "react";

import Banner from "../components/home/Banner";
import Categories from "../components/home/Categories";
import Benefits from "../components/home/Benefits";
import Newsletter from "../components/home/Newsletter";
import ProductList from "../components/products/ProductList";

import { getProducts } from "../services/productService";
import classes from "./HomePage.module.css";

const HomePage = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <main className={classes.homePage}>
      <Banner />

      <Categories />

      <section className={classes.productsSection}>
        <div className="container">
          <p className={classes.sectionSubtitle}>MADE THE HARD WAY</p>

          <h2 className={classes.sectionTitle}>TOP TRENDING PRODUCTS</h2>

          <ProductList products={products} />
        </div>
      </section>

      <Benefits />
      <Newsletter />
    </main>
  );
};

export default HomePage;

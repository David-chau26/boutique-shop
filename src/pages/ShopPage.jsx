import { useEffect, useMemo, useState } from "react";
import ProductList from "../components/products/ProductList";
import { getProducts } from "../services/productService";
import classes from "./ShopPage.module.css";

const categories = [
  {
    title: "APPLE",
    items: ["All"],
  },
  {
    title: "IPHONE & MAC",
    items: ["iPhone", "iPad", "MacBook"],
  },
  {
    title: "WIRELESS",
    items: ["Airpod", "Watch"],
  },
  {
    title: "OTHER",
    items: ["Mouse", "Keyboard", "Other"],
  },
];

const ShopPage = () => {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 9;

  // Lấy danh sách sản phẩm
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error("Cannot fetch products:", error);
      }
    };

    fetchProducts();
  }, []);

  // Lọc và sắp xếp sản phẩm
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Lọc theo danh mục    ? : optional chaining
    if (selectedCategory !== "All") {
      result = result.filter((product) =>
        product.category
          ?.toLowerCase()
          .includes(selectedCategory.toLowerCase()),
      );
    }

    // Tìm kiếm theo tên
    if (searchTerm.trim() !== "") {
      result = result.filter((product) =>
        product.name?.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }

    // Sắp xếp
    if (sortOption === "lowToHigh") {
      result.sort((a, b) => Number(a.price) - Number(b.price));
    }

    if (sortOption === "highToLow") {
      result.sort((a, b) => Number(b.price) - Number(a.price));
    }

    if (sortOption === "nameAZ") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [products, selectedCategory, searchTerm, sortOption]);

  // Phân trang
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const startIndex = (currentPage - 1) * productsPerPage;

  const displayedProducts = filteredProducts.slice(
    startIndex,
    startIndex + productsPerPage,
  );

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
    setCurrentPage(1);
  };

  const handleSortChange = (event) => {
    setSortOption(event.target.value);
    setCurrentPage(1);
  };

  return (
    <main className={classes.shopPage}>
      {/* Banner */}
      <section className={classes.banner}>
        <h1>SHOP</h1>
        <span>SHOP</span>
      </section>

      {/* Nội dung Shop */}
      <section className={classes.shopContent}>
        {/* Sidebar */}
        <aside className={classes.sidebar}>
          <h3>CATEGORIES</h3>

          {categories.map((group) => (
            <div className={classes.categoryGroup} key={group.title}>
              <h4>{group.title}</h4>

              {group.items.map((category) => (
                <button
                  key={category}
                  className={`${classes.categoryButton} ${
                    selectedCategory === category ? classes.activeCategory : ""
                  }`}
                  onClick={() => handleCategoryChange(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          ))}
        </aside>

        {/* Khu vực sản phẩm */}
        <section className={classes.productSection}>
          <div className={classes.toolbar}>
            {/* ô search------------------------------------ */}
            <input
              type="text"
              placeholder="Enter Search Here!"
              value={searchTerm}
              onChange={handleSearchChange}
              className={classes.searchInput}
            />
            {/* ô select ----------------------------------- */}
            <select
              value={sortOption}
              onChange={handleSortChange}
              className={classes.sortSelect}
            >
              <option value="default">Default sorting</option>
              <option value="lowToHigh">Price: Low to High</option>
              <option value="highToLow">Price: High to Low</option>
              <option value="nameAZ">Name: A-Z</option>
            </select>
          </div>

          <ProductList products={displayedProducts} directToDetail={true} />

          {/* Phân trang */}
          <div className={classes.pagination}>
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              «
            </button>

            {Array.from({ length: totalPages }, (_, index) => (
              <button
                key={index + 1}
                className={currentPage === index + 1 ? classes.activePage : ""}
                onClick={() => setCurrentPage(index + 1)}
              >
                {index + 1}
              </button>
            ))}

            <button
              disabled={currentPage === totalPages || totalPages === 0}
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              »
            </button>
          </div>

          <p className={classes.resultText}>
            Showing {filteredProducts.length === 0 ? 0 : startIndex + 1}–
            {Math.min(startIndex + productsPerPage, filteredProducts.length)} of{" "}
            {filteredProducts.length} results
          </p>
        </section>
      </section>
    </main>
  );
};

export default ShopPage;

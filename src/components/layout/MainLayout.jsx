import { Outlet } from "react-router-dom";

import Navbar from "./Navbar";
import Footer from "./Footer";
import ProductPopup from "../products/ProductPopup";
import FloatingChat from "../livechat/FloatingChat";

const MainLayout = () => {
  return (
    <>
      <Navbar />

      <main>
        <Outlet />
      </main>

      <Footer />
      <ProductPopup />
      <FloatingChat />
    </>
  );
};

export default MainLayout;

import Navbar from "../components/layout/Navbar";
import FeaturedProducts from "../components/sections/FeaturedProducts";
import Footer from "../components/layout/Footer";

const MenuPage = () => {
  return (
    <>
      <Navbar />

      <div className="pt-24">
        <FeaturedProducts />
      </div>

      <Footer />
    </>
  );
};

export default MenuPage;
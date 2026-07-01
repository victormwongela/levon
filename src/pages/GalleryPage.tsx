import Navbar from "../components/layout/Navbar";
import Gallery from "../components/sections/Gallery";
import Footer from "../components/layout/Footer";

const GalleryPage = () => {
  return (
    <>
      <Navbar />

      <div className="pt-24">
        <Gallery />
      </div>

      <Footer />
    </>
  );
};

export default GalleryPage;
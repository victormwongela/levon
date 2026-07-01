import Navbar from "../components/layout/Navbar";
import About from "../components/sections/About";
import Footer from "../components/layout/Footer";

const AboutPage = () => {
  return (
    <>
      <Navbar />

      <div className="pt-24">
        <About />
      </div>

      <Footer />
    </>
  );
};

export default AboutPage;
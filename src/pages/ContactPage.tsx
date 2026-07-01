import Navbar from "../components/layout/Navbar";
import Contact from "../components/sections/Contact";
import Footer from "../components/layout/Footer";

const ContactPage = () => {
  return (
    <>
      <Navbar />

      <div className="pt-24">
        <Contact />
      </div>

      <Footer />
    </>
  );
};

export default ContactPage;
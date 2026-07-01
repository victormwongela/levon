import Navbar from "../components/layout/Navbar";
import Booking from "../components/sections/Booking";
import Footer from "../components/layout/Footer";

const BookingPage = () => {
  return (
    <>
      <Navbar />
      <div className="pt-24">
        <Booking />
      </div>
      <Footer />
    </>
  );
};

export default BookingPage;
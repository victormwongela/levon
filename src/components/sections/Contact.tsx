import {
  FaWhatsapp,
  FaInstagram,
  FaTiktok,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section className="py-24 bg-orange-50">
      <div className="container mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">
          <span className="text-amber-600 uppercase tracking-widest">
            Contact Us
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            We'd Love to Hear From You
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Have a question, want to place an order, or need a custom cake?
            Reach out through any of the channels below.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Contact Details */}
          <div className="bg-white rounded-3xl shadow-lg p-8">

            <h3 className="text-3xl font-bold mb-8">
              Contact Information
            </h3>

            <div className="space-y-6">

              <a
                href="tel:+254798266313"
                className="flex items-center gap-4 hover:text-amber-600 transition"
              >
                <FaPhoneAlt size={22} />
                <span>+254 798 266 313</span>
              </a>

              <a
                href="mailto:info@levonbakery.com"
                className="flex items-center gap-4 hover:text-amber-600 transition"
              >
                <FaEnvelope size={22} />
                <span>info@levonbakery.com</span>
              </a>

              <div className="flex items-center gap-4">
                <FaMapMarkerAlt size={22} />
                <span>Kibwezi, Kenya</span>
              </div>

              <a
                href="https://wa.me/254798266313"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-green-600 hover:scale-105 transition"
              >
                <FaWhatsapp size={28} />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href="https://instagram.com/levonbakery"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-pink-600 hover:scale-105 transition"
              >
                <FaInstagram size={28} />
                <span>@levonbakery</span>
              </a>

              <a
                href="https://www.tiktok.com/@levonbakery"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 hover:scale-105 transition"
              >
                <FaTiktok size={28} />
                <span>@levonbakery</span>
              </a>

            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-3xl shadow-lg p-8">

            <h3 className="text-3xl font-bold mb-8">
              Send Us a Message
            </h3>

            <form className="space-y-5">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full border rounded-xl p-4 outline-none focus:ring-2 focus:ring-amber-500"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full border rounded-xl p-4 outline-none focus:ring-2 focus:ring-amber-500"
              />

              <input
                type="text"
                placeholder="Subject"
                className="w-full border rounded-xl p-4 outline-none focus:ring-2 focus:ring-amber-500"
              />

              <textarea
                rows={5}
                placeholder="Your Message"
                className="w-full border rounded-xl p-4 outline-none focus:ring-2 focus:ring-amber-500"
              />

              <button
                type="submit"
                className="w-full bg-amber-600 text-white py-4 rounded-xl font-semibold hover:bg-amber-700 transition"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
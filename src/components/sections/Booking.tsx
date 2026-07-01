import { CalendarDays, Clock3, Cake, Truck } from "lucide-react";

const Booking = () => {
  return (
    <section className="min-h-screen bg-orange-50 py-20">
      <div className="container mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">
          <span className="text-amber-600 uppercase tracking-[4px] font-semibold">
            Reserve Your Order
          </span>

          <h1 className="text-5xl md:text-6xl font-bold mt-4">
            Book Fresh Bakery Delights
          </h1>

          <p className="text-gray-600 max-w-2xl mx-auto mt-5">
            Whether you're celebrating a birthday, wedding, anniversary,
            or simply craving freshly baked treats, place your booking
            in advance and let us prepare something special.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left Side */}
          <div className="bg-gradient-to-br from-amber-600 to-orange-700 rounded-3xl p-10 text-white shadow-xl">

            <h2 className="text-4xl font-bold mb-6">
              Why Book With Levon Bakery?
            </h2>

            <p className="text-orange-100 mb-10">
              Every order is handcrafted with premium ingredients and
              prepared with care by our professional bakers.
            </p>

            <div className="space-y-6">

              <div className="flex gap-4 items-start">
                <Cake className="mt-1" />
                <div>
                  <h3 className="font-semibold text-xl">
                    Custom Cake Designs
                  </h3>
                  <p className="text-orange-100">
                    Personalized cakes for birthdays, weddings and events.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <Truck className="mt-1" />
                <div>
                  <h3 className="font-semibold text-xl">
                    Pickup or Delivery
                  </h3>
                  <p className="text-orange-100">
                    Choose how you'd like to receive your order.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <CalendarDays className="mt-1" />
                <div>
                  <h3 className="font-semibold text-xl">
                    Flexible Scheduling
                  </h3>
                  <p className="text-orange-100">
                    Select the date that works best for you.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <Clock3 className="mt-1" />
                <div>
                  <h3 className="font-semibold text-xl">
                    Freshly Baked
                  </h3>
                  <p className="text-orange-100">
                    Every order is baked fresh before pickup or delivery.
                  </p>
                </div>
              </div>

            </div>

            <div className="mt-12 bg-white/10 rounded-2xl p-6">
              <h3 className="text-2xl font-bold mb-3">
                ⭐ Customer Satisfaction
              </h3>

              <p className="text-orange-100">
                Join hundreds of happy customers who trust Levon Bakery
                for their special occasions.
              </p>
            </div>

          </div>

          {/* Right Side */}
          <div className="bg-white rounded-3xl shadow-xl p-10">

            <h2 className="text-3xl font-bold mb-8">
              Booking Form
            </h2>

            <form className="space-y-6">

              <input
                type="text"
                placeholder="Full Name"
                className="w-full border rounded-xl p-4 focus:ring-2 focus:ring-amber-500 outline-none"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full border rounded-xl p-4 focus:ring-2 focus:ring-amber-500 outline-none"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full border rounded-xl p-4 focus:ring-2 focus:ring-amber-500 outline-none"
              />

              <select className="w-full border rounded-xl p-4">
                <option>Select Product</option>
                <option>Birthday Cake</option>
                <option>Wedding Cake</option>
                <option>Cupcakes</option>
                <option>Croissants</option>
                <option>Cookies</option>
                <option>Bread</option>
                <option>Pastries</option>
              </select>

              <input
                type="number"
                placeholder="Quantity / Servings"
                className="w-full border rounded-xl p-4"
              />

              <select className="w-full border rounded-xl p-4">
                <option>Pickup</option>
                <option>Delivery</option>
              </select>

              <div className="grid md:grid-cols-2 gap-4">

                <input
                  type="date"
                  className="border rounded-xl p-4"
                />

                <input
                  type="time"
                  className="border rounded-xl p-4"
                />

              </div>

              <textarea
                rows={5}
                placeholder="Special Instructions..."
                className="w-full border rounded-xl p-4"
              />

              <button
                type="submit"
                className="w-full bg-amber-600 hover:bg-amber-700 text-white py-4 rounded-xl text-lg font-semibold transition"
              >
                Book Now
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Booking;
const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    review:
      "The cakes are absolutely delicious. Levon Bakery never disappoints!",
  },
  {
    id: 2,
    name: "James Mwangi",
    review:
      "Fresh bread every morning. The customer service is excellent.",
  },
  {
    id: 3,
    name: "Mary Wanjiku",
    review:
      "Best pastries in town. Highly recommend Levon Bakery.",
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">

        <div className="text-center mb-14">
          <span className="text-amber-600 uppercase tracking-widest">
            Testimonials
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            What Our Customers Say
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="bg-orange-50 p-8 rounded-3xl shadow-md"
            >
              <div className="text-yellow-500 text-xl mb-4">
                ★★★★★
              </div>

              <p className="text-gray-600 mb-6">
                "{item.review}"
              </p>

              <h3 className="font-bold text-lg">
                {item.name}
              </h3>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
const Newsletter = () => {
  return (
    <section className="py-24 bg-stone-900 text-white">
      <div className="container mx-auto px-6">

        <div className="max-w-3xl mx-auto text-center">

          <span className="uppercase tracking-widest text-amber-400">
            Newsletter
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
            Subscribe For Sweet Updates
          </h2>

          <p className="text-gray-300 mb-10">
            Get notified about new products, promotions,
            and exclusive bakery offers.
          </p>

          <form className="flex flex-col md:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-6 py-4 rounded-full text-black outline-none"
            />

            <button
              type="submit"
              className="bg-amber-600 px-8 py-4 rounded-full font-semibold hover:bg-amber-700 transition"
            >
              Subscribe
            </button>
          </form>

        </div>

      </div>
    </section>
  );
};

export default Newsletter;
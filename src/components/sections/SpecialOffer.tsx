const SpecialOffer = () => {
  return (
    <section className="py-24 bg-amber-600 text-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">

          <span className="uppercase tracking-widest">
            Limited Offer
          </span>

          <h2 className="text-4xl md:text-6xl font-bold mt-4 mb-6">
            Buy 2 Cakes & Get 1 Free
          </h2>

          <p className="text-lg mb-8">
            Celebrate your sweet moments with our delicious
            handcrafted cakes. Available this weekend only.
          </p>

          <button className="bg-white text-amber-700 px-8 py-4 rounded-full font-semibold hover:scale-105 transition">
            Order Now
          </button>

        </div>
      </div>
    </section>
  );
};

export default SpecialOffer;
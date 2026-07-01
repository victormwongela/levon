const Hero = () => {
  return (
    <section
      className="h-screen bg-cover bg-center flex items-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1509440159596-0249088772ff')",
      }}
    >
      <div className="bg-black/50 w-full h-full flex items-center">
        <div className="container mx-auto px-6">

          <h1 className="text-6xl font-bold text-white mb-6">
            Freshly Baked Happiness
          </h1>

          <p className="text-xl text-gray-200 max-w-xl mb-8">
            Discover artisan breads, cakes and pastries
            made with love every day.
          </p>

          <button className="bg-amber-600 text-white px-8 py-4 rounded-full">
            Order Now
          </button>

        </div>
      </div>
    </section>
  );
};

export default Hero;
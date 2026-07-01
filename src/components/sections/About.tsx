const About = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-10">

        <img
          src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f"
          className="rounded-3xl"
        />

        <div>
          <h2 className="text-5xl font-bold mb-6">
            Our Story
          </h2>

          <p className="text-gray-600">
            Levon Bakery creates delicious artisan breads,
            pastries and cakes using premium ingredients.
          </p>
        </div>

      </div>
    </section>
  );
};

export default About;
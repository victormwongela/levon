const categories = [
  {
    id: 1,
    emoji: "🥖",
    name: "Artisan Bread",
  },
  {
    id: 2,
    emoji: "🎂",
    name: "Cakes",
  },
  {
    id: 3,
    emoji: "🥐",
    name: "Pastries",
  },
  {
    id: 4,
    emoji: "🍪",
    name: "Cookies",
  },
  {
    id: 5,
    emoji: "🍩",
    name: "Doughnuts",
  },
  {
    id: 6,
    emoji: "☕",
    name: "Beverages",
  },
];

const Categories = () => {
  return (
    <section className="py-24 bg-orange-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-14">
          <span className="text-amber-600 uppercase tracking-widest">
            Categories
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Explore Our Menu
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          {categories.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl p-10 text-center shadow-md hover:-translate-y-2 transition duration-300"
            >
              <div className="text-5xl mb-4">
                {item.emoji}
              </div>

              <h3 className="text-xl font-semibold">
                {item.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
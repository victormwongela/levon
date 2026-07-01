const galleryImages = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff",
    title: "Fresh Bread",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587",
    title: "Chocolate Cake",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1555507036-ab794f4afe5a",
    title: "Croissants",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1486427944299-d1955d23e34d",
    title: "Cupcakes",
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1519864600265-abb23847ef2c",
    title: "Cookies",
  },
  {
    id: 6,
    image:
      "https://images.unsplash.com/photo-1517433670267-08bbd4be890f",
    title: "Bakery Interior",
  },
];

const Gallery = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-14">
          <span className="text-amber-600 uppercase tracking-widest font-semibold">
            Our Gallery
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Fresh From Our Oven
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto mt-4">
            Take a look at our handcrafted breads, pastries,
            cakes, and delicious bakery creations.
          </p>
        </div>

        {/* Images Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryImages.map((item) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-3xl shadow-lg"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-80 w-full object-cover transition duration-500 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                <h3 className="text-white text-2xl font-bold">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
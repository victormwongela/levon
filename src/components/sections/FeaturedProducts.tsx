import ProductCard from "../ui/ProductCard";
import { products } from "../../data/products";

const FeaturedProducts = () => {
  return (
    <section className="py-20 bg-orange-50">
      <div className="container mx-auto px-6">

        <h2 className="text-5xl font-bold text-center mb-12">
          Best Sellers
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((item) => (
            <ProductCard key={item.id} {...item} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default FeaturedProducts;
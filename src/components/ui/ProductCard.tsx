type Props = {
  name: string;
  price: string;
  image: string;
};

const ProductCard = ({ name, price, image }: Props) => {
  return (
    <div className="bg-white rounded-3xl shadow-lg overflow-hidden">

      <img
        src={image}
        alt={name}
        className="h-72 w-full object-cover"
      />

      <div className="p-6">
        <h3 className="text-2xl font-bold">{name}</h3>

        <p className="text-amber-700 my-3">{price}</p>

        <button className="bg-amber-600 text-white px-6 py-3 rounded-full">
          Order Now
        </button>
      </div>

    </div>
  );
};

export default ProductCard;
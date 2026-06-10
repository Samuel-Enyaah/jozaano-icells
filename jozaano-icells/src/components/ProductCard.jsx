const products = [
  {
    name: "iPhone 14 Pro Max",
    price: "GH₵ 9,800",
    tag: "Hot Deal",
    image: "https://pngimg.com/uploads/iphone_14/iphone_14_PNG22.png",
  },
  {
    name: "Samsung S24 Ultra",
    price: "GH₵ 10,500",
    tag: "New Arrival",
    image: "https://www.pngmart.com/files/22/iPhone-14-Pro-Max-PNG-HD.png",
  },
  {
    name: "iPhone 13",
    price: "GH₵ 5,900",
    tag: "Best Seller",
    image: "https://pngimg.com/uploads/iphone_13/iphone_13_PNG20.png",
  },
  {
    name: "AirPods Pro",
    price: "GH₵ 1,200",
    tag: "Accessory",
    image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=800",
  },
];

const ProductCard = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="flex justify-between items-end mb-8">
        <div>
          <p className="text-green-400 font-bold">Featured Deals</p>
          <h2 className="text-4xl font-black mt-2">Popular Phones 🔥</h2>
        </div>

        <button className="hidden md:block text-blue-400 font-semibold">
          View All Products →
        </button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.name}
            className="bg-white/5 border border-white/10 rounded-3xl p-5 hover:-translate-y-2 transition duration-300"
          >
            <span className="text-xs bg-green-500/20 text-green-400 px-3 py-1 rounded-full">
              {product.tag}
            </span>

            <div className="h-52 flex items-center justify-center my-6">
              <img
                src={product.image}
                alt={product.name}
                className="max-h-48 object-contain"
              />
            </div>

            <h3 className="font-bold text-lg">{product.name}</h3>
            <p className="text-green-400 text-2xl font-black mt-2">
              {product.price}
            </p>

            <button className="w-full mt-5 bg-gradient-to-r from-blue-600 to-green-400 py-3 rounded-xl font-bold">
              Order Now
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductCard;
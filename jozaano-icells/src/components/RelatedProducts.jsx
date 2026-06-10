import { Link } from "react-router-dom";
import { products } from "../data/products";

const RelatedProducts = ({ currentProductId }) => {
  const relatedProducts = products
    .filter((product) => product.id !== currentProductId)
    .slice(0, 3);

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="mb-10">
        <p className="text-green-400 font-bold">
          Recommended For You
        </p>

        <h2 className="text-4xl font-black mt-2">
          You May Also Like
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {relatedProducts.map((product) => (
          <Link
            key={product.id}
            to={`/product/${product.id}`}
            className="bg-white/5 border border-white/10 rounded-3xl p-5 hover:border-green-400 transition"
          >
            <div className="h-52 flex items-center justify-center mb-4">
              <img
                src={product.image}
                alt={product.name}
                className="max-h-48 object-contain"
              />
            </div>

            <h3 className="font-bold text-xl">
              {product.name}
            </h3>

            <p className="text-gray-400 mt-1">
              {product.brand}
            </p>

            <p className="text-green-400 text-2xl font-black mt-3">
              {product.price}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default RelatedProducts;
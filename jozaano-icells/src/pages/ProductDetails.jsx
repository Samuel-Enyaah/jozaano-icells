import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";
import { useParams } from "react-router-dom";
import { products } from "../data/products";
import RelatedProducts from "../components/RelatedProducts";

const ProductDetails = () => {
  const { id } = useParams();

  const product = products.find((item) => item.id === id);

  if (!product) {
    return (
      <main className="min-h-screen bg-[#030712] text-white">
        <Navbar />
        <div className="text-center py-32">
          <h1 className="text-4xl font-black">Product Not Found</h1>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#030712] text-white">
      <Navbar />

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-10">
            <img
              src={product.image}
              alt={product.name}
              className="w-full max-w-md mx-auto object-contain"
            />
          </div>

          {/* Product Details */}
          <div>
            <span className="bg-green-500/20 text-green-400 px-4 py-2 rounded-full">
              {product.tag}
            </span>

            <h1 className="text-5xl font-black mt-5">
              {product.name}
            </h1>

            <p className="text-gray-400 mt-2">
              {product.brand}
            </p>

            <p className="text-green-400 text-5xl font-black mt-6">
              {product.price}
            </p>
            <span className="text-green-400 font-bold">
              ✓ Available Now
            </span>

            <div className="mt-8 space-y-4">
              <div className="flex justify-between border-b border-white/10 pb-3">
                <span>Storage</span>
                <span>{product.storage}</span>
              </div>

              <div className="flex justify-between border-b border-white/10 pb-3">
                <span>Condition</span>
                <span>{product.condition}</span>
              </div>

              <div className="flex justify-between border-b border-white/10 pb-3">
                <span>Battery</span>
                <span>{product.battery}</span>
              </div>
              <div className="mt-8">
                <h3 className="font-bold text-xl mb-3">
                  Description
                </h3>

                <p className="text-gray-400 leading-8">
                  {product.description}
                </p>
              </div>

              <ul className="mt-6 space-y-3">
                <li>✓ Original Device</li>
                <li>✓ Warranty Available</li>
                <li>✓ Nationwide Delivery</li>
                <li>✓ Device Swap Accepted</li>
              </ul>
            </div>

              <a
                  href={`https://wa.me/233XXXXXXXXX?text=${encodeURIComponent(
                    `Hello Jozaano_iCells,
                I'm interested in the ${product.name}.
                Price: ${product.price}.
                Is it still available?`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center mt-10 w-full bg-gradient-to-r from-blue-600 to-green-400 py-4 rounded-xl font-black"
                >
                  Order On WhatsApp
            </a>
          </div>
        </div>
      </section>

      <RelatedProducts currentProductId={product.id} />
      <Footer />
      <WhatsAppButton />
    </main>
  );
};

export default ProductDetails;
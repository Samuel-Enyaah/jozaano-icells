import { Link } from "react-router-dom";
import { useState } from "react"; 
import { products } from "../data/products";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";



const Shop = () => {
    const [activeCategory, setActiveCategory] = useState("All");
    const [searchTerm, setSearchTerm] = useState("");

    const filteredProducts = products.filter((product) => {
        const matchesCategory =
          activeCategory === "All" ||
          product.brand === activeCategory;

        const matchesSearch =
          product.name
            .toLowerCase()
            .includes(searchTerm.toLowerCase());

        return matchesCategory && matchesSearch;
      });
  return (
    <main className="min-h-screen bg-[#030712] text-white">
      <Navbar />

      <section className="max-w-7xl mx-auto px-6 py-14">
        <div className="text-center mb-12">
          <p className="text-green-400 font-bold">Shop Devices</p>
          <h1 className="text-5xl font-black mt-3">Available Phones</h1>
          <p className="text-gray-400 mt-4">
            Browse original phones, accessories, swaps and installment deals.
          </p>
        </div>

        <div className="mb-12 rounded-3xl overflow-hidden bg-gradient-to-r from-blue-600 to-green-500 p-8 md:p-12">
          <div className="max-w-2xl">
            <p className="font-bold text-white/90 mb-3">
              🔥 Deal Of The Week
            </p>

            <h2 className="text-4xl md:text-5xl font-black">
              Samsung S24 Ultra
            </h2>

            <p className="mt-4 text-lg text-white/90">
              Premium performance, stunning camera quality,
              and nationwide delivery available.
            </p>

            <button className="mt-6 bg-white text-black px-6 py-3 rounded-xl font-bold">
              Order Now
            </button>
          </div>
        </div>

        <div className="max-w-xl mx-auto mb-8">
          <input
            type="text"
            placeholder="Search iPhone, Samsung, AirPods..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 outline-none"
          />
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {["All", "Apple", "Samsung", "Tecno", "Infinix", "Accessories"].map((cat) => (
            <button
                onClick={() => setActiveCategory(cat)}
            
              key={cat}
              className={`px-5 py-2 rounded-full border transition ${
                    activeCategory === cat
                        ? "bg-green-500 border-green-400 text-white"
                        : "bg-white/5 border-white/10 hover:bg-green-500"
                    }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.name}
              className="bg-white/5 border border-white/10 rounded-3xl p-5"
            >
              <span className="text-xs bg-green-500/20 text-green-400 px-3 py-1 rounded-full">
                {product.tag}
              </span>

              <div className="h-56 flex items-center justify-center my-6 overflow-hidden rounded-2xl">
                <Link to={`/product/${product.id}`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="max-h-52 w-full object-contain"
                  />
                </Link>
              </div>

              <p className="text-sm text-gray-400">{product.brand}</p>
              <Link
                    to={`/product/${product.id}`}
                    className="font-bold text-xl mt-1 block hover:text-green-400"
                    >
                    {product.name}
                </Link>
              <p className="text-green-400 text-2xl font-black mt-2">
                From {product.price}
              </p>

              <button className="w-full mt-5 bg-gradient-to-r from-blue-600 to-green-400 py-3 rounded-xl font-bold">
                Order on WhatsApp
              </button>
            </div>
          ))}
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  );
};

export default Shop;
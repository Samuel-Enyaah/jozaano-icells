const BrandsSection = () => {
  const brands = [
    "Apple",
    "Samsung",
    "Tecno",
    "Infinix",
    "Google Pixel",
    "Xiaomi",
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="text-center mb-10">
        <p className="text-green-400 font-bold">Available Brands</p>
        <h2 className="text-4xl font-black mt-2">
          Top Smartphone Brands
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {brands.map((brand) => (
          <div
            key={brand}
            className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center font-bold hover:border-green-400 transition"
          >
            {brand}
          </div>
        ))}
      </div>
    </section>
  );
};

export default BrandsSection;
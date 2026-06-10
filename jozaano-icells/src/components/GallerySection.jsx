const GallerySection = () => {
  const images = [
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1000",
    "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=1000",
    "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=1000",
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="text-center mb-10">
        <p className="text-green-400 font-bold">
          Inside Our Store
        </p>

        <h2 className="text-4xl font-black mt-2">
          Latest Arrivals
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {images.map((image, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-3xl border border-white/10"
          >
            <img
              src={image}
              alt="Store"
              className="w-full h-[280px] object-cover hover:scale-105 transition duration-500"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default GallerySection;
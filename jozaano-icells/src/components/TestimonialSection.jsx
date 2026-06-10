const TestimonialSection = () => {
  const reviews = [
    {
      name: "Kwame",
      text: "Bought my iPhone 14 Pro Max here. Everything was original and delivery was fast.",
    },
    {
      name: "Ama",
      text: "Very trusted seller. I received exactly what was advertised.",
    },
    {
      name: "Kofi",
      text: "Best phone plug in Ghana. Their customer service is excellent.",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center mb-12">
        <p className="text-green-400 font-bold">
          Customer Reviews
        </p>
        <h2 className="text-4xl font-black mt-3">
          What Customers Say
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {reviews.map((review) => (
          <div
            key={review.name}
            className="bg-white/5 border border-white/10 rounded-3xl p-6"
          >
            <div className="text-yellow-400 mb-4">
              ⭐⭐⭐⭐⭐
            </div>

            <p className="text-gray-300 mb-5">
              "{review.text}"
            </p>

            <h4 className="font-bold">
              {review.name}
            </h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialSection;
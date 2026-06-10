const StatsSection = () => {
  const stats = [
    {
      number: "6,800+",
      label: "Happy Customers",
    },
    {
      number: "10,000+",
      label: "Devices Sold",
    },
    {
      number: "5+",
      label: "Years Experience",
    },
    {
      number: "24/7",
      label: "Customer Support",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="bg-gradient-to-r from-blue-600/20 to-green-500/20 border border-white/10 rounded-3xl p-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat) => (
            <div key={stat.label}>
              <h2 className="text-4xl md:text-5xl font-black text-green-400">
                {stat.number}
              </h2>
              <p className="text-gray-300 mt-2">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
import {
  ShieldCheck,
  Truck,
  RefreshCw,
  BadgeCheck,
} from "lucide-react";

const TrustSection = () => {
  const features = [
    {
      icon: ShieldCheck,
      title: "100% Original Devices",
      desc: "All phones are verified and tested before delivery.",
    },
    {
      icon: Truck,
      title: "Fast Delivery",
      desc: "Nationwide delivery available across Ghana.",
    },
    {
      icon: RefreshCw,
      title: "Device Swap",
      desc: "Trade in your old phone and upgrade easily.",
    },
    {
      icon: BadgeCheck,
      title: "Trusted Seller",
      desc: "Thousands of happy customers trust Jozaano_iCells.",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center mb-12">
        <p className="text-green-400 font-bold">Why Choose Us</p>
        <h2 className="text-4xl font-black mt-3">
          Buy With Confidence
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="bg-white/5 border border-white/10 rounded-3xl p-6"
            >
              <Icon size={40} className="text-green-400 mb-4" />

              <h3 className="font-bold text-xl mb-3">
                {item.title}
              </h3>

              <p className="text-gray-400">
                {item.desc}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default TrustSection;
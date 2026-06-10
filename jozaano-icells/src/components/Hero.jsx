import { ArrowRight, Phone, ShieldCheck, Truck, RefreshCw } from "lucide-react";

const Hero = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-12 grid lg:grid-cols-2 gap-12 items-center">
      <div>
        <span className="inline-flex items-center gap-2 bg-blue-600/20 text-blue-400 border border-blue-500/40 px-4 py-2 rounded-full text-sm mb-6">
          ⚡ Trusted Phone Plug in Ghana
        </span>

        <h1 className="text-5xl md:text-7xl font-black leading-tight">
          Premium Phones.
          <br />
          Best Deals.
          <br />
          <span className="bg-gradient-to-r from-blue-500 to-green-400 text-transparent bg-clip-text">
            100% Trusted.
          </span>
        </h1>

        <p className="text-gray-300 mt-6 text-lg max-w-xl">
          Buy original iPhones, Samsung phones, accessories, swaps and
          installment deals from Jozaano_iCells.
        </p>

        <div className="flex flex-wrap gap-4 mt-8">
          <button className="bg-gradient-to-r from-blue-600 to-green-400 px-7 py-4 rounded-xl font-bold flex items-center gap-2">
            Shop Phones <ArrowRight size={18} />
          </button>

          <button className="border border-white/20 px-7 py-4 rounded-xl font-bold flex items-center gap-2">
            Call Seller <Phone size={18} />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-10">
          {[
            [ShieldCheck, "Original"],
            [Truck, "Delivery"],
            [RefreshCw, "Swap"],
            [Phone, "Installment"],
          ].map(([Icon, text]) => (
            <div key={text} className="bg-white/5 border border-white/10 rounded-2xl p-4">
              <Icon className="text-green-400 mb-3" />
              <p className="font-semibold">{text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="relative">
        <div className="absolute inset-0 bg-blue-600/30 blur-3xl rounded-full" />

        <div className="relative bg-white/5 border border-white/10 rounded-[2rem] p-8 min-h-[520px] flex flex-col justify-center">
          <img
            src="https://pngimg.com/uploads/iphone_14/iphone_14_PNG22.png"
            alt="Premium iPhone"
            className="w-full max-w-[360px] mx-auto object-contain drop-shadow-2xl"
          />

          <div className="mt-6 grid grid-cols-3 gap-4 text-center">
            <div>
              <h3 className="text-2xl font-black">6.8K+</h3>
              <p className="text-gray-400 text-sm">Followers</p>
            </div>
            <div>
              <h3 className="text-2xl font-black">20K+</h3>
              <p className="text-gray-400 text-sm">Likes</p>
            </div>
            <div>
              <h3 className="text-2xl font-black">24/7</h3>
              <p className="text-gray-400 text-sm">Support</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
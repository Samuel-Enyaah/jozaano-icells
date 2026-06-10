import { ArrowRight, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";

const CTASection = () => {
  const phoneNumber = "233XXXXXXXXX";
  const message =
    "Hello Jozaano_iCells, I want to buy or enquire about a phone.";

  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <section className="max-w-7xl mx-auto px-6 py-14">
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-r from-blue-600 to-green-500 p-10 md:p-14">
        <div className="absolute -right-20 -top-20 w-72 h-72 bg-white/20 rounded-full blur-3xl" />
        <div className="absolute -left-20 -bottom-20 w-72 h-72 bg-black/20 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-3xl">
          <p className="text-white/90 font-bold mb-3">
            Ready for your next device?
          </p>

          <h2 className="text-4xl md:text-6xl font-black leading-tight">
            Get Original Phones At The Best Price.
          </h2>

          <p className="text-white/90 mt-5 text-lg">
            Chat with Jozaano_iCells today for iPhones, Samsung phones,
            AirPods, swaps, installment deals and fast delivery.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <Link
              to="/shop"
              className="bg-white text-[#030712] px-7 py-4 rounded-xl font-black flex items-center gap-2"
            >
              Shop Now <ArrowRight size={18} />
            </Link>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#030712] text-white px-7 py-4 rounded-xl font-black flex items-center gap-2"
            >
              WhatsApp Us <MessageCircle size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
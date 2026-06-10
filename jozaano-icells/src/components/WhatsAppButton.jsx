import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  const phoneNumber = "233XXXXXXXXX";
  const message = "Hello Jozaano_iCells, I want to make an enquiry about a phone.";

  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-400 text-white px-4 py-3 rounded-full shadow-2xl flex items-center gap-2 font-bold"
    >
      <MessageCircle size={22} />
      WhatsApp Us
    </a>
  );
};

export default WhatsAppButton;
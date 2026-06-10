import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";
import TrustSection from "../components/TrustSection";
import WhatsAppButton from "../components/WhatsAppButton";
import StatsSection from "../components/StatsSection";
import TestimonialSection from "../components/TestimonialSection";
import BrandsSection from "../components/BrandsSection";
import CTASection from "../components/CTASection";
import GallerySection from "../components/GallerySection";

const Home = () => {
  return (
    <main className="min-h-screen bg-[#030712] text-white">
        <Navbar />
        <Hero />
        <StatsSection />
        <BrandsSection />
        <GallerySection />
        <TrustSection />
        <ProductCard />
        <TestimonialSection />
        <CTASection />
        <Footer />
        <WhatsAppButton />
    </main>
  );
};

export default Home;
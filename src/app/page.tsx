import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/home/HeroSection";
import FeaturedListings from "@/components/home/FeaturedListings";
import ContactSection from "@/components/contact/ContactSection";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-[100dvh] bg-gray-50">
      <Navbar />
      <HeroSection />

      {/* Wave transition for Listings */}
      <div className="relative -mt-10 z-20">
        <div className="absolute top-0 left-0 w-full h-24 bg-linear-to-b from-transparent to-gray-50"></div>
      </div>

      <FeaturedListings />
      <ContactSection />
      <Footer />
    </main>
  );
}

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ContactSection from "@/components/contact/ContactSection";

export default function ContactPage() {
  return (
    <main className="min-h-[100dvh] bg-gray-50">
      <Navbar />
      <div className="pt-10">
        <ContactSection />
      </div>
      <Footer />
    </main>
  );
}

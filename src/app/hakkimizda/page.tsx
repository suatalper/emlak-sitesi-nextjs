import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function AboutPage() {
  return (
    <main className="min-h-[100dvh] bg-gray-50">
      <Navbar />
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Hakkımızda</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Site Emlak olarak 20 yılı aşkın süredir güvenilir ve profesyonel
          gayrimenkul danışmanlığı hizmeti sunuyoruz.
        </p>
      </div>
      <Footer />
    </main>
  );
}

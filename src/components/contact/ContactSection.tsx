"use client";

import { Phone, Mail, MapPin, Send } from "lucide-react";
import { FormEvent } from "react";

export default function ContactSection() {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    console.log("Form submission:", data);
    alert("Mesajınız alındı! En kısa sürede size dönüş yapacağız.");
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section className="py-20 bg-gray-50 relative overflow-hidden" id="contact">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-red-50/50 skew-x-12 transform origin-top-right"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-gray-900 mb-4 tracking-tight">
            İletişim
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Sorularınız için bizimle iletişime geçin veya aşağıdaki formu
            doldurun.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Side: Info & Map */}
          <div className="space-y-8">
            {/* Contact Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start space-x-4">
                <div className="p-3 bg-red-50 rounded-xl">
                  <Phone className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Telefon</h3>
                  <p className="text-gray-600">0532 662 04 67</p>
                  <p className="text-gray-400 text-sm">
                    Hafta içi: 09:00 - 18:00
                  </p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start space-x-4">
                <div className="p-3 bg-red-50 rounded-xl">
                  <Mail className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">E-posta</h3>
                  <p className="text-gray-600">info@siteemlak.com</p>
                  <p className="text-gray-400 text-sm">
                    7/24 Bize yazabilirsiniz
                  </p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start space-x-4 md:col-span-2">
                <div className="p-3 bg-red-50 rounded-xl">
                  <MapPin className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Adres</h3>
                  <p className="text-gray-600">
                    Mahmutbey Mah. 2404 Sk. İstoç 44 Ada No: 55 Bağcılar /
                    İSTANBUL
                  </p>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="h-[400px] w-full rounded-2xl overflow-hidden shadow-lg border-4 border-white">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3008.283838456658!2d28.81763887648358!3d41.06173251610452!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14caa56054817a0b%3A0x629557b777a940!2zxLBzdG_DpyBUaWNhcmV0IE1lcmtlemkgNDQgYWRh!5e0!3m2!1sen!2str!4v1707255555555!5m2!1sen!2str"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              ></iframe>
            </div>
          </div>

          {/* Right Side: Contact Form */}
          <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Bize Mesaj Gönderin
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label
                  htmlFor="name"
                  className="text-sm font-semibold text-gray-700"
                >
                  Ad Soyad
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="Adınız ve Soyadınız"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-red-600 focus:ring-4 focus:ring-red-50 transition-all duration-300"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label
                    htmlFor="phone"
                    className="text-sm font-semibold text-gray-700"
                  >
                    Telefon
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    placeholder="05XX XXX XX XX"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-red-600 focus:ring-4 focus:ring-red-50 transition-all duration-300"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="subject"
                    className="text-sm font-semibold text-gray-700"
                  >
                    Konu
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-red-600 focus:ring-4 focus:ring-red-50 transition-all duration-300 cursor-pointer"
                  >
                    <option value="Satılık">Satılık İlanlar</option>
                    <option value="Kiralık">Kiralık İlanlar</option>
                    <option value="Danışmanlık">Danışmanlık</option>
                    <option value="Diğer">Diğer</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="message"
                  className="text-sm font-semibold text-gray-700"
                >
                  Mesajınız
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Mesajınızı buraya yazın..."
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-red-600 focus:ring-4 focus:ring-red-50 transition-all duration-300 resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-red-200 transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center space-x-2"
              >
                <span>Mesaj Gönder</span>
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

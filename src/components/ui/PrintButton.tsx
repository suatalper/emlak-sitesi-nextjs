"use client";

import { Printer } from "lucide-react";

export default function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="p-2 bg-white/10 hover:bg-white/20 text-white backdrop-blur-md rounded-full transition-all print:hidden"
      title="Yazdır / PDF Olarak Kaydet"
    >
      <Printer size={20} />
    </button>
  );
}

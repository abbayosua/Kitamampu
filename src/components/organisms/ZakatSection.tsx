"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Calculator, BookOpen, Heart } from "lucide-react";

const zakatItems = [
  {
    title: "Zakat Fitrah",
    description: "Zakat fitrah yang wajib dikeluarkan setiap Ramadhan. Mudah bayar secara online.",
    icon: <BookOpen className="text-[#00AEF0]" size={24} />,
    href: "#",
  },
  {
    title: "Zakat Maal",
    description: "Zakat harta yang wajib dikeluarkan apabila sudah mencapai nisab.",
    icon: <Calculator className="text-[#00AEF0]" size={24} />,
    href: "#",
  },
  {
    title: "Zakat Penghasilan",
    description: "Zakat profesi dari penghasilan bulanan atau tahunan kamu.",
    icon: <Heart className="text-[#00AEF0]" size={24} />,
    href: "#",
  },
];

export default function ZakatSection() {
  return (
    <section className="py-10 md:py-14 px-4 md:px-6 bg-[#f0f9ff]">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          {/* Left */}
          <div className="flex-1">
            <h2 className="text-xl md:text-2xl font-bold text-[#404040] mb-2">
              Zakat Online dengan Mudah
            </h2>
            <p className="text-sm text-[#999] mb-6 max-w-lg">
              Tunaikan kewajiban zakat kamu secara online dengan cara yang mudah, aman,
              dan amanah. Didistribusikan oleh lembaga zakat terpercaya.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              {zakatItems.map((item) => (
                <div
                  key={item.title}
                  className="flex-1 bg-white rounded-xl p-4 border border-gray-100 hover:shadow-md transition-shadow"
                >
                  <div className="w-10 h-10 rounded-full bg-[#eef9fd] flex items-center justify-center mb-3">
                    {item.icon}
                  </div>
                  <h3 className="text-sm font-bold text-[#404040] mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#999] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right CTA */}
          <div className="flex-shrink-0 w-full lg:w-auto">
            <div className="bg-gradient-to-br from-[#00AEF0] to-[#0088cc] rounded-2xl p-6 md:p-8 text-center lg:text-left">
              <h3 className="text-white text-lg font-bold mb-2">
                Kalkulator Zakat
              </h3>
              <p className="text-white/80 text-sm mb-4">
                Hitung zakat kamu dengan mudah menggunakan kalkulator zakat kami.
              </p>
              <Button className="bg-white text-[#00AEF0] hover:bg-white/90 rounded-full text-sm font-semibold gap-2">
                Hitung Zakat
                <ArrowRight size={16} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

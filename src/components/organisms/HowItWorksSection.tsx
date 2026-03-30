"use client";

import {
  Search,
  ClipboardList,
  Share2,
  CheckCircle2,
} from "lucide-react";

const steps = [
  {
    icon: <Search className="text-white" size={24} />,
    number: "01",
    title: "Cari Campaign",
    description: "Temukan campaign yang sesuai dengan keinginan hatimu untuk berdonasi.",
    color: "bg-[#00AEF0]",
  },
  {
    icon: <ClipboardList className="text-white" size={24} />,
    number: "02",
    title: "Pilih Nominal",
    description: "Pilih nominal donasi dan metode pembayaran yang kamu inginkan.",
    color: "bg-[#FF7041]",
  },
  {
    icon: <CheckCircle2 className="text-white" size={24} />,
    number: "03",
    title: "Lakukan Pembayaran",
    description: "Selesaikan pembayaran melalui berbagai channel yang tersedia.",
    color: "bg-[#66BB6A]",
  },
  {
    icon: <Share2 className="text-white" size={24} />,
    number: "04",
    title: "Bagikan Kebaikan",
    description: "Bagikan campaign ke teman-temanmu agar dampak kebaikan semakin luas.",
    color: "bg-[#AB47BC]",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="py-12 md:py-16 px-4 md:px-6">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="text-xl md:text-2xl font-bold text-[#404040]">
            Cara Berdonasi di Kitabisa
          </h2>
          <p className="text-sm text-[#999] mt-2">
            Hanya 4 langkah mudah untuk berbagi kebaikan
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div key={step.number} className="relative text-center">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-[2px] bg-gradient-to-r from-gray-200 to-gray-100" />
              )}

              <div
                className={`w-16 h-16 rounded-full ${step.color} flex items-center justify-center mx-auto mb-4 relative z-10`}
              >
                {step.icon}
              </div>
              <div className="text-[#00AEF0] text-xs font-bold mb-1">
                Langkah {step.number}
              </div>
              <h3 className="text-sm font-bold text-[#404040] mb-2">
                {step.title}
              </h3>
              <p className="text-xs text-[#999] leading-relaxed max-w-[200px] mx-auto">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

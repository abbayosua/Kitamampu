"use client";

import {
  Heart,
  Shield,
  Zap,
  Users,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: <Heart className="text-[#00AEF0]" size={28} />,
    title: "Donasi Mudah",
    description:
      "Donasi kapan saja dan di mana saja dengan berbagai metode pembayaran yang tersedia.",
  },
  {
    icon: <Shield className="text-[#00AEF0]" size={28} />,
    title: "Amanah & Transparan",
    description:
      "Setiap pencairan dana dipantau dan dilaporkan secara transparan kepada donatur.",
  },
  {
    icon: <Zap className="text-[#00AEF0]" size={28} />,
    title: "Verifikasi Ketat",
    description:
      "Campaign diverifikasi oleh tim kami untuk memastikan keaslian dan kebutuhan yang mendesak.",
  },
  {
    icon: <Users className="text-[#00AEF0]" size={28} />,
    title: "Kolaborasi Massal",
    description:
      "Bergotong royong bersama jutaan donatur untuk dampak yang lebih besar.",
  },
];

export default function FeatureSection() {
  return (
    <section className="py-12 md:py-16 px-4 md:px-6 bg-[#f7fbfd]">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="text-xl md:text-2xl font-bold text-[#404040]">
            Kenapa Kitabisa?
          </h2>
          <p className="text-sm text-[#999] mt-2 max-w-md mx-auto">
            Platform crowdfunding #1 di Indonesia yang dipercaya jutaan orang
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white rounded-xl p-5 text-center hover:shadow-md transition-shadow duration-300 border border-gray-100"
            >
              <div className="w-14 h-14 rounded-full bg-[#eef9fd] flex items-center justify-center mx-auto mb-4">
                {feature.icon}
              </div>
              <h3 className="text-sm font-bold text-[#404040] mb-2">
                {feature.title}
              </h3>
              <p className="text-xs text-[#999] leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <Button className="bg-[#00AEF0] hover:bg-[#0099cc] text-white rounded-full px-8 py-2.5 text-sm font-semibold gap-2">
            Mulai Galang Dana
            <ArrowRight size={16} />
          </Button>
        </div>
      </div>
    </section>
  );
}

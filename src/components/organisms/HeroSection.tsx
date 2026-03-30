"use client";

import { useState } from "react";
import HeroBanner from "@/components/molecules/HeroBanner";

const slides = [
  {
    title: "Saling Jaga Untuk Sesama",
    subtitle: "Saling Jaga",
    description:
      "Bergotong royong membantu saudara-saudara kita yang terdampak bencana alam. Setiap donasi sangat berarti bagi mereka.",
    ctaText: "Donasi Sekarang",
    image: "https://picsum.photos/seed/kitabisa-hero1/1200/600",
  },
  {
    title: "Zakat Fitrah Online",
    subtitle: "Ramadhan 1446 H",
    description:
      "Tunaikan zakat fitrah kamu secara online dengan mudah dan amanah melalui Kitabisa. Berbagi kebaikan di bulan suci.",
    ctaText: "Bayar Zakat",
    image: "https://picsum.photos/seed/kitabisa-hero2/1200/600",
  },
  {
    title: "Galang Dana untuk Siapa Saja",
    subtitle: "Mulai Aksi",
    description:
      "Buat penggalangan dana untuk kebutuhan medis, pendidikan, bencana alam, dan berbagai kebaikan lainnya.",
    ctaText: "Mulai Galang Dana",
    image: "https://picsum.photos/seed/kitabisa-hero3/1200/600",
  },
];

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="px-4 md:px-6 pt-4 md:pt-6">
      <div className="mx-auto max-w-7xl">
        <HeroBanner
          key={currentSlide}
          title={slides[currentSlide].title}
          subtitle={slides[currentSlide].subtitle}
          description={slides[currentSlide].description}
          ctaText={slides[currentSlide].ctaText}
          backgroundImage={slides[currentSlide].image}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      </div>
    </section>
  );
}

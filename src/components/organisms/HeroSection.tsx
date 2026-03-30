"use client";

import { useState, useRef } from "react";
import HeroBanner from "@/components/molecules/HeroBanner";

const slides = [
  {
    title: "Saling Jaga Untuk Sesama",
    subtitle: "Saling Jaga",
    description:
      "Bergotong royong membantu saudara-saudara kita yang terdampak bencana alam. Setiap donasi sangat berarti bagi mereka.",
    ctaText: "Donasi Sekarang",
    image: "https://loremflickr.com/1200/600/charity,volunteers/all",
  },
  {
    title: "Zakat Fitrah Online",
    subtitle: "Ramadhan 1446 H",
    description:
      "Tunaikan zakat fitrah kamu secara online dengan mudah dan amanah melalui Kitabisa. Berbagi kebaikan di bulan suci.",
    ctaText: "Bayar Zakat",
    image: "https://loremflickr.com/1200/600/mosque,ramadan/all",
  },
  {
    title: "Galang Dana untuk Siapa Saja",
    subtitle: "Mulai Aksi",
    description:
      "Buat penggalangan dana untuk kebutuhan medis, pendidikan, bencana alam, dan berbagai kebaikan lainnya.",
    ctaText: "Mulai Galang Dana",
    image: "https://loremflickr.com/1200/600/community,people/all",
  },
];

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const handleCtaClick = () => {
    // Only trigger upload on "Donasi Sekarang" button
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        alert("Ok");
      } else {
        alert("Upload gagal, coba lagi.");
      }
    } catch {
      alert("Upload gagal, coba lagi.");
    } finally {
      setUploading(false);
      // Reset input so same file can be re-uploaded
      e.target.value = "";
    }
  };

  return (
    <section className="px-4 md:px-6 pt-4 md:pt-6">
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        onChange={handleFileChange}
      />

      <div className="mx-auto max-w-7xl">
        <HeroBanner
          key={currentSlide}
          title={slides[currentSlide].title}
          subtitle={slides[currentSlide].subtitle}
          description={slides[currentSlide].description}
          ctaText={uploading ? "Mengupload..." : slides[currentSlide].ctaText}
          backgroundImage={slides[currentSlide].image}
          onCtaClick={handleCtaClick}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      </div>
    </section>
  );
}

"use client";

import { cn } from "@/lib/utils";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeroBannerProps {
  title: string;
  subtitle: string;
  description: string;
  ctaText: string;
  backgroundImage: string;
  onCtaClick?: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  className?: string;
}

export default function HeroBanner({
  title,
  subtitle,
  description,
  ctaText,
  backgroundImage,
  onCtaClick,
  onPrev,
  onNext,
  className,
}: HeroBannerProps) {
  return (
    <div
      className={cn(
        "relative w-full h-[280px] md:h-[400px] rounded-2xl overflow-hidden bg-cover bg-center",
        className
      )}
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center h-full px-6 md:px-12 max-w-2xl">
        <span className="text-[#00AEF0] text-xs md:text-sm font-semibold uppercase tracking-wider mb-2">
          {subtitle}
        </span>
        <h1 className="text-white text-2xl md:text-4xl font-bold leading-tight mb-2 md:mb-3">
          {title}
        </h1>
        <p className="text-white/80 text-sm md:text-base mb-4 md:mb-6 line-clamp-2">
          {description}
        </p>
        <Button
          onClick={onCtaClick}
          className="bg-[#00AEF0] hover:bg-[#0099cc] text-white rounded-full px-6 py-2.5 w-fit text-sm font-semibold flex items-center gap-2"
        >
          {ctaText}
          <ArrowRight size={16} />
        </Button>
      </div>

      {/* Navigation Arrows */}
      {onPrev && onNext && (
        <div className="absolute bottom-4 right-4 md:bottom-6 md:right-8 flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={onPrev}
            className="bg-white/20 hover:bg-white/30 text-white rounded-full w-8 h-8"
          >
            <ChevronLeft size={18} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={onNext}
            className="bg-white/20 hover:bg-white/30 text-white rounded-full w-8 h-8"
          >
            <ChevronRight size={18} />
          </Button>
        </div>
      )}

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
        <div className="w-6 h-1.5 rounded-full bg-white" />
        <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
        <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
      </div>
    </div>
  );
}

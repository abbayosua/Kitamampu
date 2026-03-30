"use client";

import { useState } from "react";
import Link from "next/link";
import KitabisaLogo from "@/components/atoms/KitabisaLogo";
import SearchInput from "@/components/atoms/SearchInput";
import { Button } from "@/components/ui/button";
import {
  Menu,
  X,
  Download,
  LogIn,
  UserPlus,
} from "lucide-react";

const navLinks = [
  { label: "Galang Dana", href: "#galang" },
  { label: "Donasi", href: "#donasi" },
  { label: "Zakat", href: "#zakat" },
  { label: "Saling Jaga", href: "#salingjaga" },
  { label: "Tentang Kami", href: "#tentang" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  return (
    <header className="sticky top-0 z-50 bg-[#00AEF0] text-white">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex items-center justify-between h-[60px]">
          {/* Left: Logo + Nav */}
          <div className="flex items-center gap-6">
            <Link href="/" className="flex-shrink-0">
              <KitabisaLogo className="h-8" />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm font-medium text-white/90 hover:text-white hover:bg-white/10 rounded-lg px-3 py-2 transition-colors no-underline"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Center: Search (desktop) */}
          <div className="hidden md:block flex-1 max-w-md mx-6">
            <SearchInput
              placeholder="Bantu siapa hari ini?"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className="[&_input]:bg-white/15 [&_input]:text-white [&_input::placeholder]:text-white/60 [&_input]:focus-visible:ring-white/30 [&_svg]:text-white/60"
            />
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2">
            {/* Desktop actions */}
            <div className="hidden md:flex items-center gap-2">
              <Button
                variant="ghost"
                className="text-white hover:bg-white/10 text-sm font-medium gap-1.5"
              >
                <LogIn size={16} />
                Masuk
              </Button>
              <Button className="bg-white text-[#00AEF0] hover:bg-white/90 rounded-full text-sm font-semibold gap-1.5 px-4">
                <UserPlus size={16} />
                Daftar
              </Button>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-white/20 bg-[#0099cc]">
          <div className="px-4 py-3">
            <SearchInput
              placeholder="Bantu siapa hari ini?"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className="mb-3 [&_input]:bg-white/15 [&_input]:text-white [&_input::placeholder]:text-white/60 [&_svg]:text-white/60"
            />
          </div>
          <nav className="flex flex-col px-2 pb-3">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-white/90 hover:text-white hover:bg-white/10 rounded-lg px-4 py-2.5 transition-colors no-underline"
              >
                {link.label}
              </Link>
            ))}
            <div className="border-t border-white/20 mt-2 pt-3 flex gap-2 px-4">
              <Button
                variant="ghost"
                className="flex-1 text-white hover:bg-white/10 text-sm font-medium"
              >
                <LogIn size={16} className="mr-1.5" />
                Masuk
              </Button>
              <Button className="flex-1 bg-white text-[#00AEF0] hover:bg-white/90 rounded-full text-sm font-semibold">
                <UserPlus size={16} className="mr-1.5" />
                Daftar
              </Button>
            </div>
            <Link
              href="#download"
              className="flex items-center gap-2 text-white/80 hover:text-white text-xs mt-3 px-4 no-underline"
            >
              <Download size={14} />
              Download Aplikasi
            </Link>
          </nav>
        </div>
      )}

      {/* Sub Navigation Bar */}
      <div className="bg-[#0088bb] hidden md:block">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="flex items-center justify-between h-[36px]">
            <div className="flex items-center gap-1 text-xs text-white/80">
              <span className="text-white/90 font-semibold">Bantu siapa hari ini?</span>
              <span className="text-white/50">—</span>
              <Link href="#" className="hover:text-white transition-colors no-underline text-white/80">
                Gempa Cianjur
              </Link>
              <Link href="#" className="hover:text-white transition-colors no-underline text-white/80">
                Palestina
              </Link>
              <Link href="#" className="hover:text-white transition-colors no-underline text-white/80">
                Anak Yatim
              </Link>
            </div>
            <div className="flex items-center gap-3">
              <Link href="#" className="flex items-center gap-1 text-xs text-white/80 hover:text-white transition-colors no-underline">
                <Download size={12} />
                Download App
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

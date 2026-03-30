"use client";

import KitabisaLogo from "@/components/atoms/KitabisaLogo";
import FooterLink from "@/components/molecules/FooterLink";
import {
  Instagram,
  Twitter,
  Facebook,
  Youtube,
  Download,
} from "lucide-react";

const socialLinks = [
  { icon: <Instagram size={18} />, href: "#", label: "Instagram" },
  { icon: <Twitter size={18} />, href: "#", label: "Twitter" },
  { icon: <Facebook size={18} />, href: "#", label: "Facebook" },
  { icon: <Youtube size={18} />, href: "#", label: "Youtube" },
];

const footerSections = [
  {
    title: "Layanan",
    links: [
      { label: "Galang Dana", href: "#" },
      { label: "Donasi", href: "#" },
      { label: "Zakat Online", href: "#" },
      { label: "Wakaf Online", href: "#" },
      { label: "Saling Jaga", href: "#" },
    ],
  },
  {
    title: "Kitabisa",
    links: [
      { label: "Tentang Kami", href: "#" },
      { label: "Karir", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Press Kit", href: "#" },
      { label: "Mitra", href: "#" },
    ],
  },
  {
    title: "Bantuan",
    links: [
      { label: "FAQ", href: "#" },
      { label: "Hubungi Kami", href: "#" },
      { label: "Kebijakan Privasi", href: "#" },
      { label: "Syarat & Ketentuan", href: "#" },
      { label: "Laporkan Masalah", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#1a1a2e] text-white">
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-10 md:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <KitabisaLogo className="h-8 mb-4" />
            <p className="text-sm text-gray-400 leading-relaxed max-w-sm mb-5">
              Kitabisa adalah platform crowdfunding #1 di Indonesia yang menjadi wadah
              galang dana, sedekah, zakat, dan wakaf secara online. Mari saling jaga
              untuk Indonesia yang lebih baik.
            </p>

            {/* Download App */}
            <div className="flex items-center gap-3 mb-5">
              <a
                href="#"
                className="flex items-center gap-2 bg-white/10 hover:bg-white/15 rounded-lg px-4 py-2.5 transition-colors no-underline"
              >
                <Download size={16} className="text-white" />
                <div>
                  <span className="text-[10px] text-gray-400 block leading-none">
                    Download di
                  </span>
                  <span className="text-xs text-white font-semibold">
                    Google Play
                  </span>
                </div>
              </a>
              <a
                href="#"
                className="flex items-center gap-2 bg-white/10 hover:bg-white/15 rounded-lg px-4 py-2.5 transition-colors no-underline"
              >
                <Download size={16} className="text-white" />
                <div>
                  <span className="text-[10px] text-gray-400 block leading-none">
                    Download di
                  </span>
                  <span className="text-xs text-white font-semibold">App Store</span>
                </div>
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#00AEF0] flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 no-underline"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {footerSections.map((section) => (
            <FooterLink key={section.title} title={section.title} links={section.links} />
          ))}
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-xs text-gray-500">
              &copy; 2025 Kitabisa. Semua hak dilindungi undang-undang.
            </p>
            <p className="text-xs text-gray-500">
              PT. Kitabisa Komunikasi Indonesia &middot; Jl. Raya Cilandak KKO No.31,
              Jakarta Selatan
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

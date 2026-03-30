import type { Metadata } from "next";
import { Rubik } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const rubik = Rubik({
  variable: "--font-rubik",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Kitabisa - Donasi, Zakat, Wakaf, dan Saling Jaga se-Indonesia",
  description:
    "Wadah galang dana, sedekah, zakat maal dan fitrah secara online. Plus, lindungi keluarga via asuransi syariah Salingjaga. Download aplikasi Kitabisa!",
  keywords: [
    "Donasi",
    "Sedekah",
    "Zakat",
    "Infaq",
    "Tolong",
    "Menolong",
    "Kitabisa",
    "Maal",
    "Penghasilan",
    "Donasi Online",
    "Zakat Online",
    "Wakaf",
    "Saling Jaga",
  ],
  authors: [{ name: "Kitabisa" }],
  icons: {
    icon: "https://assets.kitabisa.cc/images/icons/meta/favicon.ico",
  },
  openGraph: {
    title: "Kitabisa - Donasi, Zakat, Wakaf, dan Saling Jaga se-Indonesia",
    description:
      "Wadah galang dana, sedekah, zakat maal dan fitrah secara online.",
    siteName: "Kitabisa",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={`${rubik.variable} font-sans antialiased bg-white text-[#404040]`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}

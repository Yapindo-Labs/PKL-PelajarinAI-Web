import type { Metadata } from "next";
import { Caveat, Poppins, Quicksand } from "next/font/google";
import "./globals.css";

const quicksand = Quicksand({
  subsets: ["latin"],
  variable: "--font-quicksand",
  weight: ["400", "500", "600", "700"],
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Pelajarin AI - Ruang Belajar Cerdas",
  description:
    "Ubah dokumen, slide, audio, dan video menjadi ringkasan terstruktur, kartu hafalan, dan latihan soal bersama Kiko.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className={`${quicksand.variable} ${poppins.variable} ${caveat.variable}`}
    >
      <body className="font-sans text-brand-ink antialiased">{children}</body>
    </html>
  );
}

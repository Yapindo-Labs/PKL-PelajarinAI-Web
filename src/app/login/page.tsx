import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Masuk | Pelajarin AI",
  description:
    "Masuk ke akun Pelajarin AI untuk melanjutkan catatan, kartu hafalan, dan latihan soal.",
};

export default function LoginPage() {
  return (
    <AuthShell
      asideNote="selamat datang kembali..."
      asideTitle="Lanjutkan sesi belajarmu hari ini"
      asideDescription="Semua catatan ringkas, kartu hafalan, dan progres kuis tetap tersimpan rapi bersama Kiko."
      asidePoints={[
        "Akses ulang catatan dan ringkasan penting",
        "Latihan lagi kartu hafalan yang belum hafal",
        "Tanya Kiko kapan saja saat materi terasa berat",
      ]}
      mascotSrc="/assets/mascot/kiko-reading.png"
      mascotAlt="Maskot Kiko sedang membaca buku"
    >
      <LoginForm />
    </AuthShell>
  );
}

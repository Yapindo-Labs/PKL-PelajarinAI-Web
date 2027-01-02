import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Daftar | Pelajarin AI",
  description:
    "Buat akun Pelajarin AI untuk mulai menyusun ringkasan, kartu hafalan, dan latihan soal.",
};

export default function RegisterPage() {
  return (
    <AuthShell
      asideNote="mulai pelan-pelan..."
      asideTitle="Satu tempat untuk semua catatan belajarmu"
      asideDescription="Daftar gratis dalam beberapa detik lalu rapikan dokumen, slide, maupun rekaman kelas bersama Kiko."
      asidePoints={[
        "Ringkas materi panjang jadi poin inti",
        "Ubah catatan jadi kartu hafalan & kuis",
        "Diskusi santai kapan saja bareng Kiko",
      ]}
      mascotSrc="/assets/mascot/kiko-books.png"
      mascotAlt="Maskot Kiko duduk di atas tumpukan buku"
    >
      <RegisterForm />
    </AuthShell>
  );
}

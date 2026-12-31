export interface FaqItem {
  id: string;
  code: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "apa-itu-pelajarin",
    code: "Q1",
    question: "Apa kegunaan utama Pelajarin AI?",
    answer:
      "Pelajarin AI membantu merapikan materi belajarmu dalam satu ruang kerja. Kamu bisa mengolah catatan, slide, rekaman suara, atau video menjadi rangkuman singkat, kartu hafalan, dan latihan soal secara otomatis.",
  },
  {
    id: "jenis-file",
    code: "Q2",
    question: "Jenis materi apa saja yang bisa diunggah?",
    answer:
      "Mendukung berkas dokumen seperti PDF, DOCX, PPTX, dan TXT, serta rekaman audio (MP3, WAV), video pembelajaran (MP4, MOV), maupun tautan video publik.",
  },
  {
    id: "paket-gratis",
    code: "Q3",
    question: "Apakah tersedia paket tanpa biaya?",
    answer:
      "Tersedia. Kamu bisa mencoba alur dasar secara gratis dengan kuota mingguan, lalu beralih ke paket berlangganan kapan saja saat butuh kapasitas lebih besar.",
  },
  {
    id: "durasi-proses",
    code: "Q4",
    question: "Berapa lama waktu untuk menyusun ringkasan?",
    answer:
      "Rata-rata hanya butuh beberapa puluh detik hingga sekitar dua menit, tergantung panjang dokumen atau durasi rekaman yang kamu unggah.",
  },
  {
    id: "etika-belajar",
    code: "Q5",
    question: "Apakah aman dipakai untuk belajar tugas sekolah atau kuliah?",
    answer:
      "Tentu saja. Tujuannya membantu kamu memahami konsep dengan lebih terarah, bukan menyalin jawaban instan. Semua ringkasan dan soal latihan dibuat agar kamu tetap aktif berpikir.",
  },
  {
    id: "peran-ai",
    code: "Q6",
    question: "Bagaimana Kiko membantu saat materi terasa sulit?",
    answer:
      "Kamu dapat mengajukan pertanyaan lanjutan langsung dari catatanmu. Kiko akan memecah istilah rumit menjadi penjelasan bertahap dengan contoh sederhana.",
  },
  {
    id: "privasi-catatan",
    code: "Q7",
    question: "Apakah dokumen yang saya unggah dijaga kerahasiaannya?",
    answer:
      "Ya. Setiap file dan catatan hanya dapat diakses melalui akunmu sendiri, tidak dipublikasikan, dan bisa kamu hapus permanen kapan pun.",
  },
];

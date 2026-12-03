import type { Metadata } from "next";
import Link from "next/link";
import { HalamanInfo } from "@/components/honix/HalamanInfo";

export const metadata: Metadata = { title: "Halaman gak ketemu · Honix JLPT" };

/* Link salah / halaman udah dihapus. */
export default function NotFound() {
  return (
    <HalamanInfo
      gambar="/honix/aset/05-pencarian-belum-ada.webp"
      judul="Halamannya gak ketemu"
      isi="Mungkin link-nya salah ketik, atau halamannya udah dipindah. Yuk balik dan lanjut belajar."
      aksi={<>
        <Link className="hx-btn hx-btn-p" href="/">Ke Beranda</Link>
        <Link className="hx-btn hx-btn-g" href="/materi">Buka Materi</Link>
      </>}
    />
  );
}

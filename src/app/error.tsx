"use client"; // error boundary wajib client component

import { useEffect } from "react";
import Link from "next/link";
import { HalamanInfo, laporError } from "@/components/honix/HalamanInfo";

/* Halaman yang crash waktu dirender. Error render gak lewat window.onerror,
   jadi PencatatError gak nangkep — dilaporin dari sini ke /admin. */
export default function Error({ error, unstable_retry }: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => { laporError(error); }, [error]);

  return (
    <HalamanInfo
      gambar="/honix/aset/06-coba-lagi.webp"
      judul="Waduh, halaman ini lagi bermasalah"
      isi={<>Biasanya cuma sebentar. Coba lagi ya — kalau masih begini, kabarin kami di <a href="mailto:honixjlpt@gmail.com">honixjlpt@gmail.com</a>.</>}
      aksi={<>
        <button type="button" className="hx-btn hx-btn-p" onClick={() => unstable_retry()}>Coba lagi</button>
        <Link className="hx-btn hx-btn-g" href="/">Ke Beranda</Link>
      </>}
    />
  );
}

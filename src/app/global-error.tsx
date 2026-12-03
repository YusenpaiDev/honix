"use client"; // error boundary wajib client component

import { useEffect } from "react";
import "./globals.css";
import { HalamanInfo, laporError } from "@/components/honix/HalamanInfo";

/* Cadangan kalau layout utama sendiri yang crash — gantiin seluruh <html>. */
export default function GlobalError({ error, unstable_retry }: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => { laporError(error); }, [error]);

  return (
    <html lang="id">
      <body className="min-h-screen app-canvas">
        <title>Honix JLPT</title>
        <HalamanInfo
          gambar="/honix/aset/06-coba-lagi.webp"
          judul="Waduh, Honix lagi bermasalah"
          isi={<>Coba muat ulang ya. Kalau masih begini, kabarin kami di <a href="mailto:honixjlpt@gmail.com">honixjlpt@gmail.com</a>.</>}
          aksi={<>
            <button type="button" className="hx-btn hx-btn-p" onClick={() => unstable_retry()}>Coba lagi</button>
            {/* <a> biasa: router-nya bisa jadi ikut rusak */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- sengaja muat ulang penuh */}
            <a className="hx-btn hx-btn-g" href="/">Ke Beranda</a>
          </>}
        />
      </body>
    </html>
  );
}

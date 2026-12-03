import "@/styles/honix.css";
import "@/styles/halaman-info.css";
import type { ReactNode } from "react";

/**
 * Halaman penuh "ada yang gak beres" (404, error) — Honix + judul + tombol.
 * Gambar dari paket aset Codex (public/honix/aset/). Tanpa hook, jadi bisa
 * dipakai dari server component (not-found) maupun client (error).
 */
export function HalamanInfo({ gambar, judul, isi, aksi }: {
  gambar: string;
  judul: string;
  isi: ReactNode;
  aksi: ReactNode;
}) {
  return (
    <main className="hx hx-info">
      <div className="hx-info-kartu">
        {/* eslint-disable-next-line @next/next/no-img-element -- ilustrasi statis, udah WebP kecil */}
        <img src={gambar} alt="" width={220} height={220} className="hx-info-img" />
        <h1>{judul}</h1>
        <p>{isi}</p>
        <div className="hx-info-aksi">{aksi}</div>
      </div>
    </main>
  );
}

/** Kirim error yang ditangkep error boundary ke /api/log-error (sama kayak PencatatError). */
export function laporError(error: Error & { digest?: string }) {
  try {
    fetch("/api/log-error", {
      method: "POST", headers: { "Content-Type": "application/json" }, keepalive: true,
      body: JSON.stringify({
        pesan: `${error.name}: ${error.message}${error.digest ? ` [digest ${error.digest}]` : ""}`,
        stack: error.stack,
        path: location.pathname,
      }),
    }).catch(() => { /* pencatatan gak boleh bikin error baru */ });
  } catch { /* idem */ }
}

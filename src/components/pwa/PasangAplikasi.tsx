"use client";

import "@/styles/rencana-dasar.css";
import "@/styles/pasang.css";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Download, X } from "lucide-react";
import { diHp, type Perangkat } from "@/lib/pasang-aturan";
import { pasangLangsung, tutupKartuPasang, useStatusPasang } from "@/lib/pasang-aplikasi";

/* Pemicu dari mana aja (kartu Beranda, menu Lainnya, menu avatar, Pengaturan). */
type Isi = "panduan" | "ok";
const pendengar = new Set<(isi: Isi) => void>();

/**
 * Tekan "Pasang": Chrome/Edge yang ngasih dialog bawaan → langsung dialog itu
 * (ikon Honix muncul di layar utama / Dock). Selain itu (iPhone, Safari Mac,
 * browser in-app, Chrome yang belum nawarin) → panduan singkat.
 * Dipanggil langsung dari handler klik: prompt() butuh gestur pengguna.
 */
export async function bukaPasang() {
  const hasil = await pasangLangsung();
  if (hasil === "accepted") pendengar.forEach(f => f("ok"));
  else if (hasil === null) pendengar.forEach(f => f("panduan"));
}

/** Dipasang sekali di NavRail (portal — ikut jalan di HP walau rail-nya disembunyiin). */
export function PasangAplikasiHost() {
  const [isi, setIsi] = useState<Isi | null>(null);
  const status = useStatusPasang();
  useEffect(() => {
    const f = (i: Isi) => setIsi(i);
    pendengar.add(f);
    return () => { pendengar.delete(f); };
  }, []);
  if (!isi || !status.siap) return null;
  return <Sheet isi={isi} perangkat={status.perangkat} onTutup={() => setIsi(null)} />;
}

const LINK = "https://www.honixjlpt.com";

function SalinLink() {
  const [ok, setOk] = useState(false);
  return (
    <div className="psg-link">
      <span>honixjlpt.com</span>
      <button type="button" className={`btn ${ok ? "btn-g" : "btn-p"}`}
        onClick={() => { navigator.clipboard?.writeText(LINK).then(() => setOk(true), () => {}); }}>
        {ok ? "✓ Disalin" : "Salin link"}
      </button>
    </div>
  );
}

const Langkah = ({ items }: { items: [ReactNode, ReactNode][] }) => (
  <ol className="psg-l">
    {items.map(([b, s], i) => <li key={i}><span className="psg-n">{i + 1}</span><div><b>{b}</b><small>{s}</small></div></li>)}
  </ol>
);

function panduan(p: Perangkat): { judul: string; isi: ReactNode } {
  switch (p) {
    case "ios": return {
      judul: "Pasang Honix di iPhone",
      isi: <>
        <p className="psg-p">Apple gak ngizinin tombol pasang otomatis, jadi lewat Safari. Cuma 3 langkah.</p>
        <Langkah items={[
          ["Ketuk Bagikan (kotak dengan panah ke atas)", "Di bar bawah Safari. Gak kelihatan? Ketuk ••• dulu. Di iPad, ada di kanan atas."],
          ["Pilih “Tambah ke Layar Utama”", "Geser ke bawah kalau belum kelihatan."],
          ["Ketuk Tambah", "Ikon Honix langsung muncul di layar utama."],
        ]} />
      </>,
    };
    case "ios-lain": return {
      judul: "Buka di Safari dulu ya",
      isi: <>
        <p className="psg-p">Di iPhone, Honix cuma bisa dipasang dari Safari. Salin link ini, tempel di Safari, terus ketuk Bagikan → Tambah ke Layar Utama.</p>
        <SalinLink />
      </>,
    };
    case "android-app": return {
      judul: "Buka di Chrome dulu ya",
      isi: <>
        <p className="psg-p">Kamu lagi buka Honix dari dalam aplikasi lain (Instagram, TikTok, dan sejenisnya). Dari sini Honix gak bisa dipasang.</p>
        <SalinLink />
        <p className="psg-hint">Tempel di Chrome, terus tekan “Pasang aplikasi” lagi. Atau ketuk ⋮ di pojok layar → Buka di browser.</p>
      </>,
    };
    case "macsafari": return {
      judul: "Pasang Honix di Mac",
      isi: <>
        <p className="psg-p">Safari gak ngizinin pasang sekali klik. Mau sekali klik? Buka honixjlpt.com di <b>Chrome</b> atau <b>Edge</b>, terus tekan Pasang aplikasi.</p>
        <SalinLink />
        <p className="psg-p">Atau tetap pakai Safari:</p>
        <Langkah items={[
          ["Klik File di bar menu atas", "Pastikan jendela Safari yang lagi buka Honix yang aktif."],
          ["Pilih “Tambahkan ke Dock”", "Butuh macOS Sonoma (14) atau lebih baru."],
          ["Klik Tambahkan", "Honix muncul di Dock & Launchpad, kebuka di jendela sendiri."],
        ]} />
      </>,
    };
    case "android": return {
      judul: "Pasang dari menu browser",
      isi: <>
        <p className="psg-p">Browser-mu belum nawarin tombol pasang otomatis, tapi tetap bisa lewat menu.</p>
        <Langkah items={[
          ["Ketuk ⋮ di pojok kanan atas", "Menu browser (Chrome, Samsung Internet, dll.)."],
          ["Pilih “Instal aplikasi” atau “Tambahkan ke layar utama”", "Namanya beda-beda tiap browser."],
        ]} />
        <p className="psg-hint">Gak ada pilihannya? Mungkin Honix udah terpasang — cek layar utama HP-mu.</p>
      </>,
    };
    default: return {
      judul: "Pasang dari browser",
      isi: <>
        <p className="psg-p">Browser-mu belum nawarin tombol pasang otomatis, tapi tetap bisa manual.</p>
        <Langkah items={[
          ["Klik ikon pasang di ujung kanan kolom alamat", "Ikon layar kecil dengan panah ke bawah (Chrome / Edge)."],
          ["Atau buka menu ⋮ → cari “Instal Honix”", "Di Chrome ada di bagian Transmisikan, simpan, dan bagikan."],
        ]} />
        <p className="psg-hint">Paling lancar pakai Chrome atau Edge. Gak ada pilihannya? Mungkin Honix udah terpasang — cek Dock / menu aplikasi.</p>
      </>,
    };
  }
}

function Sheet({ isi, perangkat, onTutup }: { isi: Isi; perangkat: Perangkat; onTutup: () => void }) {
  const tutupRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const semula = document.activeElement as HTMLElement | null;
    tutupRef.current?.focus({ preventScroll: true });
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") onTutup(); };
    window.addEventListener("keydown", esc);
    const ov = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", esc);
      document.documentElement.style.overflow = ov;
      if (semula?.isConnected) semula.focus({ preventScroll: true });
    };
  }, [onTutup]);

  const p = isi === "ok"
    ? {
        judul: "Honix udah terpasang!",
        isi: <p className="psg-p">{diHp(perangkat) ? "Ikonnya udah ada di layar utama HP-mu." : "Ikonnya ada di Dock / menu aplikasi. Bisa langsung kamu buka."}</p>,
      }
    : panduan(perangkat);

  return createPortal(
    <div className="rbk">
      <div className="ov" onClick={e => { if (e.target === e.currentTarget) onTutup(); }}>
        <div className="card sheet psg" role="dialog" aria-modal="true" aria-labelledby="psg-judul">
          <div className="psg-h">
            {/* eslint-disable-next-line @next/next/no-img-element -- ikon statis kecil */}
            <img src="/icons/icon-128.webp" alt="" width={44} height={44} className="psg-ikon" />
            <h2 id="psg-judul">{p.judul}</h2>
            <button ref={tutupRef} type="button" className="psg-x" onClick={onTutup} aria-label="Tutup"><X size={18} /></button>
          </div>
          {p.isi}
          <button type="button" className="btn btn-p psg-oke" onClick={onTutup}>Oke</button>
        </div>
      </div>
    </div>,
    document.body,
  );
}

/** Kartu ajakan di Beranda — gaya sama kayak kartu Discord (dipasang di kolom HP & sidebar desktop). */
export function KartuPasang({ letak }: { letak: "samping" | "kolom" }) {
  const s = useStatusPasang();
  if (!s.siap || s.diAplikasi || s.pernahPasang || s.ditutup) return null;
  const hp = diHp(s.perangkat);
  const panduanSaja = s.perangkat === "ios" || s.perangkat === "ios-lain" || s.perangkat === "android-app" || s.perangkat === "macsafari";
  return (
    <div className={`bv-scard card dc-ajak dc-${letak} psg-ajak`}>
      <div className="s-h">
        Aplikasi
        <button type="button" className="dc-tutup" onClick={tutupKartuPasang} aria-label="Tutup ajakan pasang aplikasi">
          <X size={13} />
        </button>
      </div>
      <div className="dc-isi">
        {/* eslint-disable-next-line @next/next/no-img-element -- ikon statis kecil */}
        <img className="psg-ajak-ikon" src="/icons/icon-128.webp" alt="" width={52} height={52} />
        <div>
          <div className="dc-t">{hp ? "Pasang Honix di HP-mu" : "Pasang Honix di laptopmu"}</div>
          <div className="dc-s">
            {hp ? "Ikonnya muncul di layar utama, kebuka kayak aplikasi. Gratis, tanpa Play Store."
                : "Ikonnya muncul di Dock / menu aplikasi, kebuka di jendela sendiri."}
          </div>
        </div>
      </div>
      <button type="button" className="btn btn-p sm dc-gabung" onClick={() => { void bukaPasang(); }}>
        <Download size={15} aria-hidden="true" /> {s.nunggu ? "Nyiapin…" : panduanSaja ? "Lihat caranya" : "Pasang sekarang"}
      </button>
    </div>
  );
}

/** Item menu (Lainnya di HP, rail & avatar di desktop). Hilang kalau lagi dibuka sebagai aplikasi. */
export function ItemPasang({ className = "nav-item", sebelum }: { className?: string; sebelum?: () => void }) {
  const s = useStatusPasang();
  if (!s.siap || s.diAplikasi) return null;
  return (
    <button type="button" className={`${className} nav-pasang`} onClick={() => { sebelum?.(); void bukaPasang(); }}>
      <Download className="nav-item-icon" size={20} aria-hidden="true" />
      <span className="nav-item-label">{s.nunggu ? "Nyiapin…" : "Pasang aplikasi"}</span>
    </button>
  );
}

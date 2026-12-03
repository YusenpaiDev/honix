import "@/styles/ikon-honix.css";
import type { CSSProperties, ReactNode } from "react";

/**
 * Set ikon Honix — digambar sendiri, gantiin emoji keyboard (📷🎯🔥…) yang
 * bikin UI kerasa "bikinan AI". Gaya: grid 24, garis 1.8 bulat, isian lembut
 * currentColor 20%, plus detail kecil (nyala di api, あ di kartu, percikan
 * di kilat). Ikon baru WAJIB ngikutin gaya ini — jangan balik ke emoji.
 */

const G = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const ISI = { fill: "currentColor", fillOpacity: 0.2 } as const;

const PATH = {
  soal: <>
    <path d="M6.5 3.5h8l3.5 3.5v12.2a1.3 1.3 0 0 1-1.3 1.3H6.5a1.3 1.3 0 0 1-1.3-1.3V4.8a1.3 1.3 0 0 1 1.3-1.3Z" {...ISI} />
    <path d="M6.5 3.5h8l3.5 3.5v12.2a1.3 1.3 0 0 1-1.3 1.3H6.5a1.3 1.3 0 0 1-1.3-1.3V4.8a1.3 1.3 0 0 1 1.3-1.3Z" {...G} />
    <path d="M8.6 11.2l1.6 1.6 3.4-3.6M8.8 16.4h6.4" {...G} />
  </>,
  akurasi: <>
    <circle cx="11" cy="13" r="7.6" {...ISI} />
    <circle cx="11" cy="13" r="7.6" {...G} />
    <circle cx="11" cy="13" r="3.4" {...G} />
    <path d="M11 13l7.5-7.5M15.6 4.6l2.9-.1-.1 2.9" {...G} />
  </>,
  api: <>
    <path d="M12.2 21c-3.9 0-6.7-2.7-6.7-6.3 0-3.3 2.3-5.4 3.6-7.6.4 1.6 1.2 2.6 2.2 3.1-.2-3 1.3-5.8 4-7.2-.4 2.6.6 4.3 2 6 1.2 1.5 2.1 3.2 2.1 5.4 0 3.8-3 6.6-7.2 6.6Z" {...ISI} />
    <path d="M12.2 21c-3.9 0-6.7-2.7-6.7-6.3 0-3.3 2.3-5.4 3.6-7.6.4 1.6 1.2 2.6 2.2 3.1-.2-3 1.3-5.8 4-7.2-.4 2.6.6 4.3 2 6 1.2 1.5 2.1 3.2 2.1 5.4 0 3.8-3 6.6-7.2 6.6Z" {...G} />
    <path d="M12.3 21c-1.8 0-3-1.2-3-2.9 0-1.6 1.2-2.6 1.9-3.7.5 1 1.2 1.4 1.9 1.6.1-.9.5-1.7 1.2-2.2.2 1.2 1.1 2 1.1 3.4 0 2.2-1.4 3.8-3.1 3.8Z" fill="currentColor" />
  </>,
  kotoba: <>
    {/* kartu belakang cuma tepinya, biar gak numpuk sama kartu depan */}
    <path d="M8.4 5.6l.3-1.9a1.4 1.4 0 0 1 1.6-1.2l8.4 1.3a1.4 1.4 0 0 1 1.2 1.6l-1.9 12.4a1.4 1.4 0 0 1-1.4 1.2" {...G} />
    <rect x="4.2" y="5.6" width="12.4" height="15.2" rx="2.2" {...ISI} />
    <rect x="4.2" y="5.6" width="12.4" height="15.2" rx="2.2" {...G} />
    <text x="10.4" y="16.6" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="currentColor" fontFamily="'Noto Sans JP','Hiragino Sans',sans-serif">あ</text>
  </>,
  bunpou: <>
    <rect x="3.6" y="13.2" width="7.4" height="6.6" rx="1.6" {...ISI} />
    <rect x="3.6" y="13.2" width="7.4" height="6.6" rx="1.6" {...G} />
    <rect x="13" y="13.2" width="7.4" height="6.6" rx="1.6" {...G} />
    <g transform="rotate(-10 12 7.5)">
      <rect x="8.3" y="4.2" width="7.4" height="6.6" rx="1.6" {...ISI} />
      <rect x="8.3" y="4.2" width="7.4" height="6.6" rx="1.6" {...G} />
    </g>
  </>,
  choukai: <>
    <path d="M4.5 14.5v-2a7.5 7.5 0 0 1 15 0v2" {...G} />
    <rect x="3.6" y="13.4" width="4.6" height="6.8" rx="2" {...ISI} />
    <rect x="3.6" y="13.4" width="4.6" height="6.8" rx="2" {...G} />
    <rect x="15.8" y="13.4" width="4.6" height="6.8" rx="2" {...ISI} />
    <rect x="15.8" y="13.4" width="4.6" height="6.8" rx="2" {...G} />
    <path d="M11 15.2c.7.5.7 1.9 0 2.4M13 14c1.4 1.1 1.4 3.7 0 4.8" {...G} strokeWidth={1.6} />
  </>,
  dokkai: <>
    <path d="M12 6.6c-2-1.5-4.6-2-7.8-1.6v13.2c3.2-.4 5.8.1 7.8 1.6 2-1.5 4.6-2 7.8-1.6V5c-3.2-.4-5.8.1-7.8 1.6Z" {...ISI} />
    <path d="M12 6.6c-2-1.5-4.6-2-7.8-1.6v13.2c3.2-.4 5.8.1 7.8 1.6 2-1.5 4.6-2 7.8-1.6V5c-3.2-.4-5.8.1-7.8 1.6Z" {...G} />
    <path d="M12 6.6v13.2M7 9.4h2.4M7 12.4h2.4M14.6 9.4H17" {...G} strokeWidth={1.6} />
  </>,
  kilat: <>
    <path d="M13.6 2.8 5.4 13.4h5.4l-1.2 7.8 8.4-10.8h-5.6l1.2-7.6Z" {...ISI} />
    <path d="M13.6 2.8 5.4 13.4h5.4l-1.2 7.8 8.4-10.8h-5.6l1.2-7.6Z" {...G} />
    <path d="M19.4 4.6l.9-1.2M20.8 8h1.4" {...G} strokeWidth={1.6} />
  </>,
  ujian: <>
    <circle cx="12" cy="13.6" r="7.2" {...ISI} />
    <circle cx="12" cy="13.6" r="7.2" {...G} />
    <path d="M12 9.6v4l2.6 1.6M10 3.2h4M18.2 6.6l1.3-1.3" {...G} />
  </>,
  kalender: <>
    <rect x="3.8" y="5.2" width="16.4" height="15" rx="3" {...ISI} />
    <rect x="3.8" y="5.2" width="16.4" height="15" rx="3" {...G} />
    <path d="M3.8 10h16.4M8.4 3.4v3.4M15.6 3.4v3.4" {...G} />
    <path d="M12 12.6l.9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3.9-1.9Z" fill="currentColor" />
  </>,
  misi: <>
    <circle cx="12" cy="12" r="8.4" {...ISI} />
    <circle cx="12" cy="12" r="8.4" {...G} />
    <path d="M15.4 8.6l-1.9 5-4.9 1.8 1.9-5 4.9-1.8Z" fill="currentColor" stroke="currentColor" strokeWidth={1.4} strokeLinejoin="round" />
  </>,
  rayakan: <>
    <path d="M4 20.2 8.2 8.4l7.4 7.4L4 20.2Z" {...ISI} />
    <path d="M4 20.2 8.2 8.4l7.4 7.4L4 20.2Z" {...G} />
    <path d="M13 4.2c.6 1.4.2 2.6-.8 3.4M19.8 11c-1.4-.6-2.6-.2-3.4.8M16.6 3.6l.4 1.6M20.4 7.4l-1.6.4" {...G} />
    <circle cx="19" cy="15.6" r="1" fill="currentColor" />
    <circle cx="9.4" cy="3.8" r="1" fill="currentColor" />
  </>,
  turun: <>
    <path d="M3.6 6.4l5.6 5.8 3.4-3.2 7.6 8M15.6 17h4.6v-4.6" {...G} />
    <path d="M3.6 20.4h16.6" {...G} strokeOpacity={0.35} />
  </>,
  malam: <>
    <path d="M19.6 14.6A8 8 0 0 1 9.4 4.4a8 8 0 1 0 10.2 10.2Z" {...ISI} />
    <path d="M19.6 14.6A8 8 0 0 1 9.4 4.4a8 8 0 1 0 10.2 10.2Z" {...G} />
    <path d="M16.4 3.8l.5 1.3 1.3.5-1.3.5-.5 1.3-.5-1.3-1.3-.5 1.3-.5.5-1.3Z" fill="currentColor" />
  </>,
  ulang: <>
    <path d="M19.2 11a7.2 7.2 0 0 0-12.6-4.2L4.8 8.6M4.6 4.4v4.4H9M4.8 13a7.2 7.2 0 0 0 12.6 4.2l1.8-1.8M19.4 19.6v-4.4H15" {...G} />
  </>,
  waktu: <>
    <path d="M7 3.6h10M7 20.4h10M8 3.6c0 4.2 4 5 4 8.4s-4 4.2-4 8.4h8c0-4.2-4-5-4-8.4s4-4.2 4-8.4" {...G} />
    <path d="M9.4 18.8c.6-1.8 2.6-2.4 2.6-3.6 0 1.2 2 1.8 2.6 3.6Z" fill="currentColor" />
  </>,
  obrolan: <>
    <path d="M4.2 6.6a2.4 2.4 0 0 1 2.4-2.4h10.8a2.4 2.4 0 0 1 2.4 2.4v7.2a2.4 2.4 0 0 1-2.4 2.4h-6.2L7 19.6v-3.4h-.4a2.4 2.4 0 0 1-2.4-2.4V6.6Z" {...ISI} />
    <path d="M4.2 6.6a2.4 2.4 0 0 1 2.4-2.4h10.8a2.4 2.4 0 0 1 2.4 2.4v7.2a2.4 2.4 0 0 1-2.4 2.4h-6.2L7 19.6v-3.4h-.4a2.4 2.4 0 0 1-2.4-2.4V6.6Z" {...G} />
    <circle cx="8.6" cy="10.2" r="1.1" fill="currentColor" />
    <circle cx="12" cy="10.2" r="1.1" fill="currentColor" />
    <circle cx="15.4" cy="10.2" r="1.1" fill="currentColor" />
  </>,
  tunas: <>
    <path d="M12 13.2C12 8.6 8.6 6.2 4.4 6.4c-.2 4.4 3 6.8 7.6 6.8ZM12 11c0-3.8 2.8-6.2 7.6-6-.1 4-2.9 6-7.6 6Z" {...ISI} />
    <path d="M12 20.4v-8M12 13.2C12 8.6 8.6 6.2 4.4 6.4c-.2 4.4 3 6.8 7.6 6.8ZM12 11c0-3.8 2.8-6.2 7.6-6-.1 4-2.9 6-7.6 6ZM7.6 20.4h8.8" {...G} />
  </>,
  peringatan: <>
    <path d="M10.4 4.6a1.8 1.8 0 0 1 3.2 0l7 12.4a1.8 1.8 0 0 1-1.6 2.7H5a1.8 1.8 0 0 1-1.6-2.7l7-12.4Z" {...ISI} />
    <path d="M10.4 4.6a1.8 1.8 0 0 1 3.2 0l7 12.4a1.8 1.8 0 0 1-1.6 2.7H5a1.8 1.8 0 0 1-1.6-2.7l7-12.4Z" {...G} />
    <path d="M12 9.4v4" {...G} />
    <circle cx="12" cy="16.4" r="1.1" fill="currentColor" />
  </>,
  gembok: <>
    <rect x="5" y="10.4" width="14" height="10" rx="2.6" {...ISI} />
    <rect x="5" y="10.4" width="14" height="10" rx="2.6" {...G} />
    <path d="M8.2 10.4V7.8a3.8 3.8 0 0 1 7.6 0v2.6M12 14.4v2.2" {...G} />
  </>,
  lampu: <>
    <path d="M12 3.4a6 6 0 0 0-3.6 10.8c.8.6 1.2 1.4 1.2 2.4h4.8c0-1 .4-1.8 1.2-2.4A6 6 0 0 0 12 3.4Z" {...ISI} />
    <path d="M12 3.4a6 6 0 0 0-3.6 10.8c.8.6 1.2 1.4 1.2 2.4h4.8c0-1 .4-1.8 1.2-2.4A6 6 0 0 0 12 3.4ZM9.8 19.6h4.4M10.6 8.2c.4-.6 1-.9 1.6-.9" {...G} />
  </>,
  bintang: <>
    <path d="M12 3.6l2.5 5.2 5.6.8-4.1 3.9 1 5.6-5-2.7-5 2.7 1-5.6-4.1-3.9 5.6-.8L12 3.6Z" {...ISI} />
    <path d="M12 3.6l2.5 5.2 5.6.8-4.1 3.9 1 5.6-5-2.7-5 2.7 1-5.6-4.1-3.9 5.6-.8L12 3.6Z" {...G} />
  </>,
  patah: <>
    <path d="M12 20s-7.6-4.6-7.6-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.6 2.6C19.6 15.4 12 20 12 20Z" {...ISI} />
    <path d="M12 20s-7.6-4.6-7.6-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.6 2.6C19.6 15.4 12 20 12 20Z" {...G} />
    <path d="M12.6 7.6 10.8 11l2.6 1.6-1.6 3.2" {...G} strokeWidth={1.6} />
  </>,
} satisfies Record<string, ReactNode>;

export type NamaIkon = keyof typeof PATH;

/** Warna bawaan per ikon — kategori yang sama selalu warna yang sama. */
const WARNA: Record<NamaIkon, string> = {
  soal: "var(--ikh-pt)", ujian: "var(--ikh-pt)", turun: "var(--ikh-pt)", peringatan: "var(--ikh-amber)", patah: "var(--ikh-pt)",
  akurasi: "var(--ikh-sage)", dokkai: "var(--ikh-sage)", ulang: "var(--ikh-sage)", tunas: "var(--ikh-sage)",
  api: "var(--ikh-amber)", kilat: "var(--ikh-amber)", rayakan: "var(--ikh-amber)", waktu: "var(--ikh-amber)", lampu: "var(--ikh-amber)", bintang: "var(--ikh-amber)",
  kotoba: "var(--ikh-teal)", choukai: "var(--ikh-teal)", misi: "var(--ikh-teal)",
  bunpou: "var(--ikh-violet)", kalender: "var(--ikh-violet)", malam: "var(--ikh-violet)", obrolan: "var(--ikh-violet)", gembok: "var(--ikh-violet)",
};

export const adalahIkon = (s: string): s is NamaIkon => s in PATH;

/** Ikon polos — ikut warna teks di sekitarnya kecuali `warna` diisi. */
export function IkonHonix({ nama, size = 20, warna, className, label }: {
  nama: NamaIkon; size?: number; warna?: boolean | string; className?: string; label?: string;
}) {
  const style: CSSProperties | undefined = warna ? { color: warna === true ? WARNA[nama] : warna } : undefined;
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={`ikh${className ? ` ${className}` : ""}`} style={style}
      role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {PATH[nama]}
    </svg>
  );
}

/** Ikon di kotak tint warna kategori (kartu statistik, daftar riwayat, notifikasi). */
export function KotakIkon({ nama, size = 34, className }: { nama: NamaIkon; size?: number; className?: string }) {
  return (
    <span className={`ikh-kotak${className ? ` ${className}` : ""}`} style={{ "--c": WARNA[nama], width: size, height: size } as CSSProperties} aria-hidden>
      <IkonHonix nama={nama} size={Math.round(size * 0.6)} />
    </span>
  );
}

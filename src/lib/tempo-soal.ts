/* Tempo ngerjain soal (timer Bank Soal): jatah waktu per soal diturunin dari
   blok waktu resmi JLPT per level (STRATEGI di strategi-ujian.ts), jadi
   "lebih cepat / lebih lambat" dibandingin sama ruang ujian beneran.
   Murni (tanpa React / "@/") biar bisa dites: tests/tempo-soal.test.mjs. */
import type { BlokWaktu } from "./strategi-ujian";

export type Ember = "mojigoi" | "bunpou" | "dokkai";
export const NAMA_EMBER: Record<Ember, string> = { mojigoi: "文字・語彙", bunpou: "文法", dokkai: "読解" };
const EMBER: Ember[] = ["mojigoi", "bunpou", "dokkai"];

/** Batas atas jatah per soal — set pendek (mis. 5 soal 読解) gak dapet
    jatah satu blok penuh. Set lengkap format JLPT gak pernah kena batas ini. */
const MAKS_PER_SOAL: Record<Ember, number> = { mojigoi: 75, bunpou: 120, dokkai: 480 };

export function emberSoal(kategori?: string | null): Ember | null {
  if (kategori === "文字" || kategori === "語彙") return "mojigoi";
  if (kategori === "文法") return "bunpou";
  if (kategori === "読解") return "dokkai";
  return null;
}

/** Menit 筆記 per ember (+ "cek ulang") dari blok waktu resmi satu level
    (`strategiUntuk(level).waktu`). */
export function menitEmber(waktu: BlokWaktu[]): Record<Ember | "cek", number> {
  const m = { mojigoi: 0, bunpou: 0, dokkai: 0, cek: 0 };
  for (const b of waktu) {
    if (b.c === "choukai") continue;
    if (b.saran) {
      for (const [k, menit] of b.saran) {
        if (k.startsWith("文字")) m.mojigoi += menit;
        else if (k === "文法") m.bunpou += menit;
        else if (k === "読解") m.dokkai += menit;
        else m.cek += menit;
      }
    } else if (b.c === "moji" || b.c === "goi") m.mojigoi += b.m;
    else if (b.c === "bunpou") m.bunpou += b.m;
    else if (b.c === "dokkai") m.dokkai += b.m;
  }
  return m;
}

export interface RencanaTempo {
  /** Jatah detik tiap soal (urut sama `questions`); 0 = soal gak dihitung (mis. 聴解). */
  perSoal: number[];
  /** Batas waktu mode Ujian buat set ini, detik (jatah semua soal + cek ulang). */
  totalDetik: number;
}

/** null = set ini gak cocok dikasih tempo (kebanyakan soalnya bukan 文字/語彙/文法/読解). */
export function rencanaTempo(waktu: BlokWaktu[], kategori: (string | null | undefined)[]): RencanaTempo | null {
  const ember = kategori.map(emberSoal);
  const dikenal = ember.filter(Boolean).length;
  if (dikenal < 3 || dikenal < kategori.length * 0.8) return null;
  const menit = menitEmber(waktu);
  const jumlah: Record<Ember, number> = { mojigoi: 0, bunpou: 0, dokkai: 0 };
  for (const e of ember) if (e) jumlah[e]++;
  const perSoal = ember.map(e => (e ? Math.min(MAKS_PER_SOAL[e], Math.round((menit[e] * 60) / jumlah[e])) : 0));
  const jatah = perSoal.reduce((n, d) => n + d, 0);
  const penuh = EMBER.reduce((n, e) => n + (jumlah[e] ? menit[e] * 60 : 0), 0);
  /* Cek ulang ikut menyusut kalau set-nya cuma sebagian ujian. */
  const cek = penuh > 0 ? Math.round(menit.cek * 60 * Math.min(1, jatah / penuh)) : 0;
  return { perSoal, totalDetik: jatah + cek };
}

export type StatusTempo = "cepat" | "pas" | "lambat";

/**
 * Dibandingin sama tempo ujian: jatah soal yang udah dijawab + jatah soal
 * yang lagi dikerjain (soal pertama yang belum dijawab).
 * `selisih` = detik di luar toleransi (selalu ≥ 0), buat ditampilin.
 */
export function tempoSaatIni(r: RencanaTempo, dijawab: Iterable<number>, detik: number): { status: StatusTempo; selisih: number } {
  const sudah = new Set(dijawab);
  let harapan = 0;
  for (const i of sudah) harapan += r.perSoal[i] ?? 0;
  let berikut = 0;
  for (let i = 0; i < r.perSoal.length; i++) if (!sudah.has(i)) { berikut = r.perSoal[i]; break; }
  const toleransi = Math.max(20, Math.round(harapan * 0.1));
  const lebih = detik - (harapan + berikut);
  if (lebih > toleransi) return { status: "lambat", selisih: lebih };
  const kurang = harapan - detik;
  if (kurang > toleransi) return { status: "cepat", selisih: kurang };
  return { status: "pas", selisih: 0 };
}

/**
 * Detik yang dipakai satu soal = waktu sejak jawaban sebelumnya (atau sejak
 * set dibuka). Dicatat sekali, pas soal itu pertama kali dijawab.
 */
export function catatDetikSoal(lama: Record<number, number>, qi: number, sekarang: number, tandaTerakhir: number): Record<number, number> {
  if (qi in lama) return lama;
  const d = Math.max(0, Math.round(sekarang - tandaTerakhir));
  if (d === 0) return lama;
  return { ...lama, [qi]: d };
}

export interface LaporanWaktu {
  pakai: number;
  target: number;
  ember: { e: Ember; pakai: number; target: number; soal: number }[];
  /** Soal paling makan waktu dibanding jatahnya (maks 3). */
  lambat: { qi: number; e: Ember; pakai: number; target: number }[];
}

/** null kalau datanya belum cukup (< 3 soal ke-catat). */
export function laporanWaktu(r: RencanaTempo, kategori: (string | null | undefined)[], detikSoal: Record<number, number>): LaporanWaktu | null {
  const ada = Object.keys(detikSoal).map(Number).filter(i => r.perSoal[i] > 0);
  if (ada.length < 3) return null;
  const per: Record<Ember, { pakai: number; target: number; soal: number }> = {
    mojigoi: { pakai: 0, target: 0, soal: 0 }, bunpou: { pakai: 0, target: 0, soal: 0 }, dokkai: { pakai: 0, target: 0, soal: 0 },
  };
  const lambat: LaporanWaktu["lambat"] = [];
  for (const qi of ada) {
    const e = emberSoal(kategori[qi]);
    if (!e) continue;
    const pakai = detikSoal[qi], target = r.perSoal[qi];
    per[e].pakai += pakai; per[e].target += target; per[e].soal++;
    if (pakai >= target * 1.5 && pakai - target >= 20) lambat.push({ qi, e, pakai, target });
  }
  lambat.sort((a, b) => (b.pakai - b.target) - (a.pakai - a.target));
  const ember = EMBER.filter(e => per[e].soal > 0).map(e => ({ e, ...per[e] }));
  return {
    pakai: ember.reduce((n, x) => n + x.pakai, 0),
    target: ember.reduce((n, x) => n + x.target, 0),
    ember,
    lambat: lambat.slice(0, 3),
  };
}

/** 75 → "1:15", 3725 → "1:02:05". */
export function formatDetik(s: number): string {
  const t = Math.max(0, Math.round(s));
  const j = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), d = t % 60;
  const dd = String(d).padStart(2, "0");
  return j > 0 ? `${j}:${String(m).padStart(2, "0")}:${dd}` : `${m}:${dd}`;
}

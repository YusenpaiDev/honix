/* Biar soal Bunpou gak itu-itu aja tiap hari (Latihan Kilat, misi langkah 3,
   drill Materi). Murni: tests/pilih-pola.test.mjs.
   - Pola yang udah keluar 2 hari terakhir ditaruh belakang antrean.
   - Pola "sering salah" dibatasi (default setengah) kecuali mode Ulang.
   - Kalimat contoh dirotasi: hindari kalimat yang terakhir dipakai pola itu. */

export type StatusPola = "wrong" | "seen" | "new" | "known";
const URUT: Record<StatusPola, number> = { wrong: 0, seen: 1, new: 2, known: 3 };

/** pola → { t: tanggal terakhir keluar (YYYY-MM-DD), c: index contoh yang dipakai } */
export type JejakPola = Record<string, { t: string; c: number }>;
export const KUNCI_JEJAK = "honix:jejak-pola";
const HARI_SEGAR = 2;
const HARI_SIMPAN = 14;

const geser = (tgl: string, n: number) => {
  const [y, m, d] = tgl.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
};

export const baruKeluar = (jejak: JejakPola, pola: string, hariIni: string) => {
  const t = jejak[pola]?.t;
  return !!t && t > geser(hariIni, -HARI_SEGAR);
};

/**
 * Urutan pola buat satu sesi (maks `jumlah`).
 * `maksSalah` = batas pola "wrong" yang boleh masuk duluan; sisanya diisi pola
 * lain, baru kalau masih kurang diisi "wrong" lagi.
 */
export function urutkanPola<T>(pola: T[], o: {
  nama: (p: T) => string;
  status: (p: T) => StatusPola;
  jejak: JejakPola;
  hariIni: string;
  jumlah: number;
  maksSalah?: number;
  acak: <U>(a: U[]) => U[];
}): T[] {
  const segar = (p: T) => (baruKeluar(o.jejak, o.nama(p), o.hariIni) ? 1 : 0);
  /* Acak dulu, lalu: belum keluar baru-baru ini → status (salah, pernah, baru, hafal). */
  const urut = o.acak(pola).sort((a, b) => segar(a) - segar(b) || URUT[o.status(a)] - URUT[o.status(b)]);
  const maks = o.maksSalah ?? o.jumlah;
  let salah = 0;
  const hasil: T[] = [], lebih: T[] = [];
  /* Per kelompok (belum keluar → baru keluar): salah duluan (sampai batas), lalu pola lain. */
  for (const kel of [0, 1]) {
    const isi = urut.filter(p => segar(p) === kel);
    for (const p of isi) {
      if (o.status(p) !== "wrong") continue;
      if (salah < maks) { hasil.push(p); salah++; } else lebih.push(p);
    }
    hasil.push(...isi.filter(p => o.status(p) !== "wrong"));
  }
  hasil.push(...lebih);
  return hasil.slice(0, o.jumlah);
}

export interface Contoh { jp: string; highlight: string; id?: string }
export const contohSah = (e?: Partial<Contoh> | null): e is Contoh =>
  !!e?.jp && !!e.highlight && e.jp.includes(e.highlight);

/** Index contoh yang dipakai: acak di antara yang sah, hindari yang terakhir dipakai. -1 = gak ada. */
export function pilihContoh(contoh: (Partial<Contoh> | null | undefined)[], terakhir: number | undefined, acak: () => number): number {
  const sah = contoh.map((e, i) => (contohSah(e) ? i : -1)).filter(i => i >= 0);
  if (!sah.length) return -1;
  const calon = sah.length > 1 && terakhir != null ? sah.filter(i => i !== terakhir) : sah;
  return calon[Math.floor(acak() * calon.length) % calon.length];
}

/** Catat pola yang keluar hari ini + contoh yang dipakai; buang jejak > 14 hari. */
export function catatJejak(jejak: JejakPola, dipakai: { nama: string; c: number }[], hariIni: string): JejakPola {
  const batas = geser(hariIni, -HARI_SIMPAN);
  const baru: JejakPola = {};
  for (const [k, v] of Object.entries(jejak)) if (v && typeof v.t === "string" && v.t > batas) baru[k] = v;
  for (const d of dipakai) baru[d.nama] = { t: hariIni, c: d.c };
  return baru;
}

export function bacaJejak(mentah: string | null): JejakPola {
  if (!mentah) return {};
  try {
    const x = JSON.parse(mentah);
    return x && typeof x === "object" && !Array.isArray(x) ? x as JejakPola : {};
  } catch { return {}; }
}

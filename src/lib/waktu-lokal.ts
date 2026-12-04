/* Cadangan waktu set di perangkat (localStorage), ditulis tiap detik.
   Database cuma ke-update pas ada jawaban / pindah app / keluar, jadi kalau
   tab ketutup, refresh, atau HP mati di tengah jalan, waktu sejak simpanan
   terakhir diambil dari sini — gak hilang, dan refresh gak bisa dipakai buat
   "balikin" waktu di mode Ujian. Murni: tests/waktu-lokal.test.mjs. */

export interface WaktuSet { d: number; s: Record<number, number> }

export const kunciWaktu = (sessionId: string) => `honix:waktu:${sessionId}`;

/** Isi localStorage yang rusak / dari versi lain → null. */
export function bacaWaktu(mentah: string | null): WaktuSet | null {
  if (!mentah) return null;
  try {
    const x = JSON.parse(mentah) as { d?: unknown; s?: unknown };
    if (typeof x.d !== "number" || !Number.isFinite(x.d) || x.d < 0) return null;
    const s: Record<number, number> = {};
    if (x.s && typeof x.s === "object") {
      for (const [k, v] of Object.entries(x.s as Record<string, unknown>)) {
        const i = Number(k);
        if (Number.isInteger(i) && i >= 0 && typeof v === "number" && v > 0) s[i] = v;
      }
    }
    return { d: Math.floor(x.d), s };
  } catch {
    return null;
  }
}

/** Gabung simpanan database & cadangan perangkat: ambil yang lebih jauh. */
export function gabungWaktu(db: WaktuSet, lokal: WaktuSet | null): WaktuSet {
  if (!lokal || lokal.d <= db.d) return db;
  return { d: lokal.d, s: { ...db.s, ...lokal.s } };
}

/* Aturan murni "Pasang aplikasi" (PWA) — tanpa window/React/alias "@/",
   biar bisa dites di tests/pasang-aturan.test.mjs. Logikanya sama kayak
   landing (public/landing/ld.js), ditambah Safari Mac & webview Android. */

/**
 * ios        Safari iPhone/iPad      → panduan Bagikan → Tambah ke Layar Utama
 * ios-lain   browser lain / in-app iOS → suruh buka di Safari
 * android    Chrome dkk di Android    → tombol pasang langsung (kalau browser ngasih)
 * android-app webview (IG, TikTok, FB…) → suruh buka di Chrome
 * macsafari  Safari di Mac            → File → Tambahkan ke Dock
 * desktop    Chrome/Edge laptop       → tombol pasang langsung (kalau browser ngasih)
 */
export type Perangkat = "ios" | "ios-lain" | "android" | "android-app" | "macsafari" | "desktop";

const IN_APP = /Instagram|FBAN|FBAV|FB_IAB|TikTok|musical_ly|BytedanceWebview|Line\/|GSA\//;

export function deteksiPerangkat(ua: string, platform = "", titikSentuh = 0): Perangkat {
  /* iPadOS ngaku "MacIntel" — bedanya cuma layar sentuh. */
  const ios = /iPhone|iPad|iPod/.test(ua) || (platform === "MacIntel" && titikSentuh > 1);
  if (ios) return /CriOS|FxiOS|EdgiOS|OPiOS/.test(ua) || IN_APP.test(ua) ? "ios-lain" : "ios";
  if (/Android/.test(ua)) return IN_APP.test(ua) || /; wv\)/.test(ua) ? "android-app" : "android";
  if (/Macintosh/.test(ua) && /Safari\//.test(ua) && !/Chrome|Chromium|Edg\/|Firefox|OPR\//.test(ua)) return "macsafari";
  return "desktop";
}

/** HP atau laptop — buat milih kata di kartu ("di HP-mu" / "di laptopmu"). */
export const diHp = (p: Perangkat) => p === "ios" || p === "ios-lain" || p === "android" || p === "android-app";

"use client";

import { useSyncExternalStore } from "react";
import { track } from "@vercel/analytics";
import { deteksiPerangkat, type Perangkat } from "./pasang-aturan";

/**
 * Status "Pasang aplikasi" (PWA) buat dalam app. Landing punya versinya
 * sendiri (public/landing/ld.js) — orang yang udah login gak pernah lihat
 * landing, jadi tombolnya diulang di sini.
 *
 * `beforeinstallprompt` cuma nembak sekali, sering sebelum komponen mana pun
 * kepasang — makanya pendengarnya dipasang waktu modul ini dimuat (diimport
 * DaftarSW di layout), bukan di dalam komponen.
 */

interface PromptPasang extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export interface StatusPasang {
  /** false di server & render pertama → kartu/tombol belum tampil (gak mismatch). */
  siap: boolean;
  perangkat: Perangkat;
  /** Lagi dibuka sebagai aplikasi (standalone) — semua tombol pasang hilang. */
  diAplikasi: boolean;
  /** Pernah dipasang dari browser ini — kartu Beranda gak muncul lagi. */
  pernahPasang: boolean;
  /** Browser ngasih tombol pasang otomatis (Chrome/Edge). */
  bisaLangsung: boolean;
  /** Kartu Beranda udah ditutup. */
  ditutup: boolean;
  /** Lagi nunggu Chrome/Edge siap nawarin pasang (habis tombol diklik). */
  nunggu: boolean;
}

const K_TUTUP = "honix:pasang-tutup";
const K_PASANG = "honix:pasang-sudah";

const baca = (k: string) => { try { return localStorage.getItem(k) === "1"; } catch { return false; } };
const tulis = (k: string, on: boolean) => {
  try { if (on) localStorage.setItem(k, "1"); else localStorage.removeItem(k); } catch { /* mode privat */ }
};

let tunda: PromptPasang | null = null;
let nunggu = false;
let cache: StatusPasang | null = null;
const pendengar = new Set<() => void>();
const kabar = () => { cache = null; pendengar.forEach(f => f()); };

const SERVER: StatusPasang = {
  siap: false, perangkat: "desktop", diAplikasi: false, pernahPasang: false, bisaLangsung: false, ditutup: true, nunggu: false,
};

function hitung(): StatusPasang {
  const n = navigator as Navigator & { standalone?: boolean };
  return {
    siap: true,
    perangkat: deteksiPerangkat(n.userAgent, n.platform, n.maxTouchPoints),
    diAplikasi: matchMedia("(display-mode: standalone)").matches || n.standalone === true,
    pernahPasang: baca(K_PASANG),
    bisaLangsung: !!tunda,
    ditutup: baca(K_TUTUP),
    nunggu,
  };
}

if (typeof window !== "undefined") {
  addEventListener("beforeinstallprompt", e => {
    e.preventDefault();               // mini-bar bawaan Chrome diganti kartu & tombol kita
    tunda = e as PromptPasang;
    tulis(K_PASANG, false);           // browser nawarin pasang = lagi gak terpasang
    kabar();
  });
  addEventListener("appinstalled", () => { tunda = null; tulis(K_PASANG, true); kabar(); });
}

function langganan(f: () => void) {
  pendengar.add(f);
  const mq = matchMedia("(display-mode: standalone)");
  mq.addEventListener("change", kabar);
  return () => { pendengar.delete(f); mq.removeEventListener("change", kabar); };
}

export function useStatusPasang(): StatusPasang {
  return useSyncExternalStore(langganan, () => (cache ??= hitung()), () => SERVER);
}

export function tutupKartuPasang() { tulis(K_TUTUP, true); kabar(); }

/* Chrome/Edge kadang belum ngasih izin pasang pas tombol diklik (baru buka
   halaman) — klik itu sendiri bikin dia siap. Tunggu sebentar biar tetap
   sekali klik; prompt() masih boleh selama gestur kliknya belum basi (±5 dtk). */
function tungguSiap(ms: number): Promise<void> {
  return new Promise(r => {
    if (tunda) return r();
    const t = setTimeout(r, ms);
    addEventListener("beforeinstallprompt", () => { clearTimeout(t); setTimeout(r, 0); }, { once: true });
  });
}

/** Browser yang (mungkin) bisa pasang sekali klik: Chrome/Edge dkk di Android & laptop. */
const bisaSekaliKlik = () => {
  const n = navigator;
  const p = deteksiPerangkat(n.userAgent, n.platform, n.maxTouchPoints);
  return p === "android" || p === "desktop";
};

/**
 * Munculin dialog pasang bawaan browser. `null` = browser gak ngasih (pakai panduan),
 * `"sibuk"` = masih nunggu dari klik sebelumnya.
 */
export async function pasangLangsung(): Promise<"accepted" | "dismissed" | "sibuk" | null> {
  if (nunggu) return "sibuk";
  if (!tunda && bisaSekaliKlik()) {
    nunggu = true; kabar();
    await tungguSiap(3500);
    nunggu = false; kabar();
  }
  const p = tunda;
  if (!p) return null;
  tunda = null;                       // prompt cuma bisa dipakai sekali
  await p.prompt();
  const { outcome } = await p.userChoice;
  if (outcome === "accepted") { tulis(K_PASANG, true); track("pasang_app", { dari: "app" }); }
  kabar();
  return outcome;
}

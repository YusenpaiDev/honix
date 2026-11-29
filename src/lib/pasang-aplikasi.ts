"use client";

import { useSyncExternalStore } from "react";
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
}

const K_TUTUP = "honix:pasang-tutup";
const K_PASANG = "honix:pasang-sudah";

const baca = (k: string) => { try { return localStorage.getItem(k) === "1"; } catch { return false; } };
const tulis = (k: string, on: boolean) => {
  try { if (on) localStorage.setItem(k, "1"); else localStorage.removeItem(k); } catch { /* mode privat */ }
};

let tunda: PromptPasang | null = null;
let cache: StatusPasang | null = null;
const pendengar = new Set<() => void>();
const kabar = () => { cache = null; pendengar.forEach(f => f()); };

const SERVER: StatusPasang = {
  siap: false, perangkat: "desktop", diAplikasi: false, pernahPasang: false, bisaLangsung: false, ditutup: true,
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

/** Munculin dialog pasang bawaan browser. `null` = browser gak ngasih (pakai panduan). */
export async function pasangLangsung(): Promise<"accepted" | "dismissed" | null> {
  const p = tunda;
  if (!p) return null;
  tunda = null;                       // prompt cuma bisa dipakai sekali
  await p.prompt();
  const { outcome } = await p.userChoice;
  if (outcome === "accepted") tulis(K_PASANG, true);
  kabar();
  return outcome;
}

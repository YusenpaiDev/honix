"use client";

import "@/styles/timer-sesi.css";
import { useEffect, useRef, useState } from "react";
import { Clock } from "lucide-react";
import { IkonHonix } from "@/components/ikon/IkonHonix";
import { formatDetik, type RencanaTempo, type StatusTempo } from "@/lib/tempo-soal";

export type ModeTimer = "santai" | "latihan" | "ujian";
const KUNCI = "honix:mode-timer";

const bacaMode = (): ModeTimer => {
  try {
    const m = typeof window === "undefined" ? null : localStorage.getItem(KUNCI);
    if (m === "santai" || m === "latihan" || m === "ujian") return m;
  } catch { /* storage diblok → default */ }
  return "latihan";
};

/** Mode terakhir yang dipilih (per perangkat). Default Latihan. Dipakai di
    komponen yang cuma ke-render di browser (player soal), jadi aman dibaca langsung. */
export function useModeTimer(): [ModeTimer, (m: ModeTimer) => void] {
  const [mode, setMode] = useState<ModeTimer>(bacaMode);
  const ubah = (m: ModeTimer) => {
    setMode(m);
    try { localStorage.setItem(KUNCI, m); } catch { /* abaikan */ }
  };
  return [mode, ubah];
}

const PILIHAN: { m: ModeTimer; t: string; d: (menit: number | null) => string }[] = [
  { m: "santai", t: "Santai", d: () => "Tanpa waktu. Fokus ke paham dulu." },
  { m: "latihan", t: "Latihan", d: () => "Waktu jalan, plus tanda kamu lebih cepat atau lambat dari tempo ujian asli." },
  { m: "ujian", t: "Ujian", d: menit => (menit ? `Hitung mundur ${menit} menit, sama kayak ruang ujian.` : "Cuma buat set format JLPT.") },
];

/**
 * Pil timer pojok bawah + menu mode. `detik` = total waktu yang udah dipakai
 * buat set ini (lintas buka-tutup). Mode Ujian butuh `rencana`.
 */
export function TimerSesi({ mode, onMode, detik, rencana, tempo }: {
  mode: ModeTimer;
  onMode: (m: ModeTimer) => void;
  detik: number;
  rencana: RencanaTempo | null;
  tempo: { status: StatusTempo; selisih: number } | null;
}) {
  const [buka, setBuka] = useState(false);
  const akarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!buka) return;
    const luar = (e: PointerEvent) => { if (!akarRef.current?.contains(e.target as Node)) setBuka(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setBuka(false); };
    document.addEventListener("pointerdown", luar);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", luar); document.removeEventListener("keydown", esc); };
  }, [buka]);

  const ujian = mode === "ujian" && !!rencana;
  const sisa = ujian ? rencana.totalDetik - detik : 0;
  const menitUjian = rencana ? Math.round(rencana.totalDetik / 60) : null;

  let nilai: string, chip: string, nada: string, judul: string;
  if (mode === "santai") {
    nilai = "—:——"; chip = "SANTAI"; nada = "mati"; judul = "Mode santai, waktu gak dihitung";
  } else if (ujian) {
    nilai = formatDetik(sisa);
    chip = sisa <= 0 ? "HABIS" : "UJIAN";
    nada = sisa <= 5 * 60 ? "genting" : sisa <= 10 * 60 ? "awas" : "ujian";
    judul = sisa <= 0 ? "Waktu ujian habis" : `Sisa waktu ujian ${formatDetik(sisa)}`;
  } else {
    nilai = formatDetik(detik);
    if (tempo && rencana) {
      chip = tempo.status === "pas" ? "PAS" : `${tempo.status === "cepat" ? "−" : "+"}${formatDetik(tempo.selisih)}`;
      nada = tempo.status;
      judul = tempo.status === "pas" ? "Tempomu pas sama ujian asli"
        : tempo.status === "cepat" ? `${formatDetik(tempo.selisih)} lebih cepat dari tempo ujian asli`
        : `${formatDetik(tempo.selisih)} lebih lambat dari tempo ujian asli`;
    } else {
      chip = "ON"; nada = "pas"; judul = "Waktu ngerjain set ini";
    }
  }

  return (
    <div className="tms" data-nada={nada} ref={akarRef}>
      {buka && (
        <div className="tms-menu" role="menu" aria-label="Mode timer">
          <div className="tms-menu-h">Mode timer</div>
          {PILIHAN.map(p => {
            const mati = p.m === "ujian" && !rencana;
            return (
              <button key={p.m} type="button" role="menuitemradio" aria-checked={mode === p.m}
                className={`tms-opsi${mode === p.m ? " on" : ""}`} disabled={mati}
                onClick={() => { onMode(p.m); setBuka(false); }}>
                <span className="tms-radio" aria-hidden />
                <span><b>{p.t}</b><small>{p.d(menitUjian)}</small></span>
              </button>
            );
          })}
          {menitUjian && <div className="tms-menu-f">Jatah ujian set ini: <b>{menitUjian} menit</b></div>}
        </div>
      )}
      <button type="button" className="tms-pil" onClick={() => setBuka(b => !b)}
        aria-haspopup="menu" aria-expanded={buka} title={judul} aria-label={`${judul}. Ganti mode timer`}>
        {ujian ? <IkonHonix nama="waktu" size={14} /> : <Clock size={13} strokeWidth={2} aria-hidden />}
        <span className="tms-val">{nilai}</span>
        <span className="tms-chip">{chip}</span>
      </button>
    </div>
  );
}

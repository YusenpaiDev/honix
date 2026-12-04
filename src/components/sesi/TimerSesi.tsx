"use client";

import "@/styles/timer-sesi.css";
import { useEffect, useRef, useState } from "react";
import { Clock, Pause, Play } from "lucide-react";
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

/** 45 → "45 dtk", 622 → "10 mnt". */
const lama = (d: number) => (d < 60 ? `${Math.round(d)} dtk` : `${Math.round(d / 60)} mnt`);

const MODE: { m: ModeTimer; t: string; d: string }[] = [
  { m: "santai", t: "Santai", d: "Waktu gak dihitung. Fokus ke paham dulu." },
  { m: "latihan", t: "Latihan", d: "Waktu jalan, dibandingin sama tempo ujian asli." },
  { m: "ujian", t: "Ujian", d: "Hitung mundur sesuai batas waktu ujian asli." },
];

/**
 * Pil timer pojok bawah → klik buka kartu: waktu besar, tempo pakai kata,
 * tombol Jeda, dan pilihan mode. `detik` = total waktu set ini (lintas buka-tutup).
 */
export function TimerSesi({ mode, onMode, detik, rencana, tempo, jeda, onJeda }: {
  mode: ModeTimer;
  onMode: (m: ModeTimer) => void;
  detik: number;
  rencana: RencanaTempo | null;
  tempo: { status: StatusTempo; selisih: number } | null;
  jeda: boolean;
  onJeda: () => void;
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

  const santai = mode === "santai";
  const ujian = mode === "ujian" && !!rencana;
  const sisa = ujian ? Math.max(0, rencana.totalDetik - detik) : 0;
  const menitUjian = rencana ? Math.round(rencana.totalDetik / 60) : null;

  /* Angka utama + kata pendek di pil + kalimat lengkap di kartu. */
  const angka = santai ? "—:——" : formatDetik(ujian ? sisa : detik);
  let kata: string, kalimat: string, nada: string;
  if (santai) {
    kata = "santai"; kalimat = "Waktu gak dihitung."; nada = "mati";
  } else if (ujian) {
    kata = sisa <= 0 ? "habis" : "sisa";
    kalimat = sisa <= 0 ? "Waktu ujian habis." : `Sisa waktu ujian dari ${menitUjian} menit.`;
    nada = sisa <= 5 * 60 ? "genting" : sisa <= 10 * 60 ? "awas" : "ujian";
  } else if (tempo && rencana) {
    kata = tempo.status === "pas" ? "pas" : tempo.status === "cepat" ? "cepat" : "lambat";
    kalimat = tempo.status === "pas" ? "Tempomu pas sama ujian asli."
      : `Lebih ${tempo.status === "cepat" ? "cepat" : "lambat"} ${lama(tempo.selisih)} dari tempo ujian asli.`;
    nada = tempo.status;
  } else {
    kata = ""; kalimat = "Waktu ngerjain set ini."; nada = "pas";
  }
  if (jeda) { kata = "jeda"; nada = "mati"; }
  const pilihan = MODE.find(x => x.m === mode)!;

  return (
    <div className="tms" data-nada={nada} ref={akarRef}>
      {buka && (
        <div className="tms-kartu" role="dialog" aria-label="Timer">
          <div className="tms-atas">
            <div>
              <div className="tms-besar">{angka}</div>
              <div className="tms-kal">{jeda ? "Lagi jeda." : kalimat}</div>
            </div>
            {!santai && (
              <button type="button" className={`tms-jeda${jeda ? " on" : ""}`} onClick={() => { onJeda(); setBuka(false); }}>
                {jeda ? <Play size={14} strokeWidth={2.2} /> : <Pause size={14} strokeWidth={2.2} />}
                {jeda ? "Lanjut" : "Jeda"}
              </button>
            )}
          </div>
          {ujian && (
            <div className="tms-sisa" aria-hidden><i style={{ width: `${(sisa / rencana.totalDetik) * 100}%` }} /></div>
          )}
          <div className="tms-seg" role="radiogroup" aria-label="Mode timer">
            {MODE.map(x => (
              <button key={x.m} type="button" role="radio" aria-checked={mode === x.m}
                className={mode === x.m ? "on" : undefined} disabled={x.m === "ujian" && !rencana}
                onClick={() => onMode(x.m)}>
                {x.t}
              </button>
            ))}
          </div>
          <p className="tms-ket">
            {pilihan.m === "ujian" && menitUjian ? `Hitung mundur ${menitUjian} menit, sama kayak ruang ujian.` : pilihan.d}
            {!rencana && " Mode Ujian cuma buat set format JLPT."}
          </p>
        </div>
      )}
      <button type="button" className="tms-pil" onClick={() => setBuka(b => !b)}
        aria-expanded={buka} aria-label={`Timer ${angka}. ${jeda ? "Lagi jeda." : kalimat} Buka pengaturan timer`}>
        {jeda ? <Pause size={13} strokeWidth={2.2} aria-hidden />
          : ujian ? <IkonHonix nama="waktu" size={15} /> : <Clock size={14} strokeWidth={2} aria-hidden />}
        <span className="tms-val">{angka}</span>
        {kata && <span className="tms-kata">{kata}</span>}
      </button>
    </div>
  );
}

"use client";

import "@/styles/timer-sesi.css";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Honix, type HonixPose } from "@/components/honix/Honix";
import { useHonix } from "@/lib/use-honix";
import { formatDetik } from "@/lib/tempo-soal";

/** Layar jeda: nutup soal (biar mode Ujian gak bisa "jeda sambil baca"). */
export function LayarJeda({ detik, ujian, onLanjut }: { detik: number; ujian: boolean; onLanjut: () => void }) {
  const tombolRef = useRef<HTMLButtonElement>(null);
  useEffect(() => { tombolRef.current?.focus(); }, []);
  if (typeof document === "undefined") return null;
  return createPortal(
    <div className="tmj" role="dialog" aria-modal="true" aria-labelledby="tmj-j">
      <div className="tmj-isi">
        <Honix pose="tidur" size={180} sizeHp={150} idle="idle-slow" dim zzz entry="in-calm" alt="" />
        <h2 id="tmj-j" className="tmj-j">Lagi jeda</h2>
        <div className="tmj-w">{formatDetik(detik)}</div>
        <p className="tmj-p">{ujian ? "Waktu ujian berhenti. Soalnya ditutup dulu biar adil." : "Waktunya berhenti. Istirahat dulu, soalnya gak ke mana-mana."}</p>
        <button ref={tombolRef} type="button" className="btn btn-primary tmj-b" onClick={onLanjut}>Lanjut</button>
      </div>
    </div>,
    document.body,
  );
}

const LANGKAH: { t: string; pose: HonixPose }[] = [
  { t: "3", pose: "tunggu" },
  { t: "2", pose: "tunjuk" },
  { t: "1", pose: "terbang" },
  { t: "Mulai!", pose: "senang" },
];

/** Hitungan 3-2-1 sebelum waktu jalan (mulai Ujian / lanjut dari jeda). */
export function HitungMulai({ onSelesai }: { onSelesai: () => void }) {
  const { kurangiGerak } = useHonix();
  const [i, setI] = useState(0);
  const selesaiRef = useRef(onSelesai);
  useEffect(() => { selesaiRef.current = onSelesai; });

  useEffect(() => {
    const t = setTimeout(() => {
      if (i >= LANGKAH.length - 1) selesaiRef.current();
      else setI(i + 1);
    }, i === LANGKAH.length - 1 ? 650 : 850);
    return () => clearTimeout(t);
  }, [i]);

  if (typeof document === "undefined") return null;
  const l = LANGKAH[i];
  return createPortal(
    <div className={`tmh${kurangiGerak ? " tmh-rm" : ""}`} role="status" aria-live="assertive">
      <div className="tmh-hx">
        {/* Semua pose dirender bertumpuk biar gambarnya udah kemuat sebelum gilirannya. */}
        {LANGKAH.map((x, n) => (
          <div key={x.pose} className={`tmh-pose${n === i ? " on" : ""}`} aria-hidden>
            <Honix pose={x.pose} size={190} sizeHp={150} idle="none" alt="" preload />
          </div>
        ))}
      </div>
      <div key={i} className={`tmh-n${l.t.length > 1 ? " kata" : ""}`}>{l.t}</div>
      <button type="button" className="tmh-skip" onClick={() => selesaiRef.current()}>Lewati</button>
    </div>,
    document.body,
  );
}

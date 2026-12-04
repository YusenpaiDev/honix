"use client";

import "@/styles/timer-sesi.css";
import { IkonHonix } from "@/components/ikon/IkonHonix";
import { formatDetik, NAMA_EMBER, type LaporanWaktu as Laporan } from "@/lib/tempo-soal";

const menit = (d: number) => Math.max(1, Math.round(d / 60));

/** Kartu "Laporan waktu" setelah set selesai: per bagian vs jatah ujian + soal paling lama. */
export function LaporanWaktu({ laporan, onLompat }: { laporan: Laporan; onLompat: (qi: number) => void }) {
  const beda = laporan.pakai - laporan.target;
  const ok = beda <= Math.max(60, laporan.target * 0.05);
  const terberat = [...laporan.ember].sort((a, b) => (b.pakai - b.target) - (a.pakai - a.target))[0];
  const vonis = ok
    ? beda < -60 ? `${menit(-beda)} menit lebih cepat dari tempo ujian. Aman, sisa waktunya bisa buat cek ulang.` : "Tempomu pas sama ujian asli."
    : `${menit(beda)} menit lebih lambat dari tempo ujian${terberat && terberat.pakai > terberat.target ? `, paling banyak kesedot di ${NAMA_EMBER[terberat.e]}` : ""}.`;

  return (
    <section className="lw" aria-label="Laporan waktu">
      <div className="lw-h">
        <div className="lw-t"><IkonHonix nama="waktu" size={18} warna /> Laporan waktu</div>
        <div className="lw-s"><b>{menit(laporan.pakai)} menit</b> dipakai · target <b>{menit(laporan.target)} menit</b></div>
      </div>
      <p className={`lw-v ${ok ? "ok" : "warn"}`}>{vonis}</p>
      <div className="lw-rows">
        {laporan.ember.map(x => {
          const skala = Math.max(x.pakai, x.target) || 1;
          return (
            <div className="lw-r" key={x.e}>
              <span className="lw-k" lang="ja">{NAMA_EMBER[x.e]}</span>
              <span className="lw-bar" role="img" aria-label={`${formatDetik(x.pakai)} dari jatah ${formatDetik(x.target)}`}>
                <i className={x.pakai > x.target ? "lebih" : undefined} style={{ width: `${(x.pakai / skala) * 100}%` }} />
                <u style={{ left: `calc(${(x.target / skala) * 100}% - 1px)` }} />
              </span>
              <span className="lw-n"><b>{formatDetik(x.pakai)}</b> / {formatDetik(x.target)}</span>
            </div>
          );
        })}
      </div>
      {laporan.lambat.length > 0 && (
        <div className="lw-lambat">
          <div className="lw-lambat-h">Paling makan waktu</div>
          {laporan.lambat.map(x => (
            <button type="button" key={x.qi} className="lw-li" onClick={() => onLompat(x.qi)}>
              <span>Soal {x.qi + 1} · <span lang="ja">{NAMA_EMBER[x.e]}</span></span>
              <span>{formatDetik(x.pakai)} (jatah {formatDetik(x.target)})</span>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

# Backlog — dikerjain berikutnya

Dicatat 3 Des 2026. Urutan = prioritas.

## 0. iPaymu (blocker duit)
- Isi placeholder `/kontak`, T&C, refund policy (alamat, telepon, bentuk usaha, tanggal).
- Pastikan env Vercel `GATEWAY_BAYAR=ipaymu` + kunci → tombol beli di `/premium`
  beneran buka halaman iPaymu. Lalu ajukan ulang verifikasi.

## 1. Bank soal: langsung lompat ke soal terakhir
Masalah: tombol "Lanjut dari soal N" di `/latihan/set` cuma buka sesi
(`/latihan/[id]` → `/analisis-foto?session=`), user harus scroll manual ke soal N. Capek.
Fix: kirim nomor soal (mis. `?soal=N` atau `#soal-N`), player `analisis-foto`
`scrollIntoView` ke soal pertama yang belum dijawab + highlight sebentar.

## 2. Hapus / batasi Edit & Hapus soal buat user
Modal "Edit Soal #N" (+ tombol hapus) di `src/app/analisis-foto/page.tsx`
(`editIdx`, ~baris 489 & 2219) gak berguna buat user biasa, malah bisa ngerusak soal.
Fix: sembunyiin buat user; tetap ada khusus admin. Ganti jadi tombol
"Laporkan soal" (flag → masuk strip "Perlu dicek" di dasbor admin).

## 3. Emoji → ikon Honix
Semua UI pakai `src/components/ikon/IkonHonix.tsx`, bukan emoji.
Audit sisa emoji di UI (grep emoji di `src/`).

## 4. Fitur "Belum paham?" — lihat `2026-12-03-jelasin-lebih-mudah.md`

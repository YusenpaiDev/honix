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
Plus **navigasi nomor soal**: bar nomor (1 2 3 … N) nempel di atas/bawah layar,
warna beda buat benar / salah / belum dijawab / soal sekarang. Tap nomor → langsung
loncat ke soal itu. Di HP bisa digeser horizontal atau dibuka jadi grid.

## 2. Hapus / batasi Edit & Hapus soal buat user
Modal "Edit Soal #N" (+ tombol hapus) di `src/app/analisis-foto/page.tsx`
(`editIdx`, ~baris 489 & 2219) gak berguna buat user biasa, malah bisa ngerusak soal.
Fix: sembunyiin buat user; tetap ada khusus admin. Ganti jadi tombol
"Laporkan soal" (flag → masuk strip "Perlu dicek" di dasbor admin).

## 3. Emoji → ikon Honix
Semua UI pakai `src/components/ikon/IkonHonix.tsx`, bukan emoji.
Audit sisa emoji di UI (grep emoji di `src/`).

## 4. Fitur "Belum paham?" — lihat `2026-12-03-jelasin-lebih-mudah.md`

## 6. XP → "Honix tumbuh" — lihat `2026-12-04-xp-honix-tumbuh.md`

## 5. HP (Safari iOS): halaman ke-refresh sendiri pas lagi scroll
Bikin bete, apalagi pas lagi ngerjain soal (jawaban/posisi bisa ilang).
Yang udah dicek:
- Pull-to-refresh udah dimatiin (`overscroll-behavior-y: none` di `globals.css`).
- `sw.js` gak maksa reload. Gak ada `location.reload()` otomatis.
Dugaan kuat: **Safari kehabisan memori, jadi tab-nya dibunuh terus dimuat ulang**.
Player soal di `analisis-foto/page.tsx` (2300+ baris) nge-render semua soal sekaligus
(furigana, gambar, audio).
Langkah:
1. Reproduksi: halaman mana, Safari biasa atau PWA, di atas halaman (tarik) atau tengah?
2. Cek memori pakai Web Inspector (Mac + iPhone) atau Playwright WebKit.
3. Fix: render soal bertahap / virtualisasi, lazy-load gambar & audio.
4. Pengaman: simpan jawaban + posisi soal ke localStorage/Supabase tiap jawab,
   jadi kalaupun reload, langsung balik ke soal terakhir (nyambung sama poin 1).

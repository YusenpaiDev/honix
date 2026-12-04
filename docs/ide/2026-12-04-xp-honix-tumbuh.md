# Ide — XP jadi apa? "Honix tumbuh bareng kamu"

Status: **IDE / draf** — rancangan owner, dikoreksi Claude 4 Des (lihat "Koreksi").
Dicatat: 4 Des 2026

## Masalah
XP cuma jadi angka Lv Honix (`src/lib/honix-level.ts`, 1000 XP/level). Naik level
gak dapet apa-apa → gak ada alasan ngejar XP.

## 1. Honix berevolusi
| Level | Gelar | Wujud |
|---|---|---|
| 1–4 | 見習い | Honix kecil bawa buku |
| 5–9 | 生徒 | seragam sekolah |
| 10–19 | 先輩 | ikat kepala 必勝 |
| 20–34 | 先生 | kacamata + jubah |
| 35+ | 達人 | versi emas |

## 2. Unlock kosmetik (1 item / level)
Aksesori Honix, bingkai kartu pamer, tema warna, gelar profil. Ikon pakai `IkonHonix`, bukan emoji.

## 3. Hadiah Premium (user gratis)
~~Tiap 5 level = 1 hari Pro, maks 3 hari/bulan~~ → **3 hari Pro tiap ganti gelar**
(Lv5, 10, 20, 35). Total terbatas sendiri, gak perlu batas bulanan.
User Pro dapet kosmetik eksklusif — **tetap dipegang walau Pro-nya habis**.
Pakai mekanisme trial, tapi label sendiri "Hadiah Pro" (jangan munculin banner "Trial mau habis").

## Hitungan
±175 XP/hari (1 set 20 soal 70% = 145 + misi 30) → 1 level ≈ 6 hari.
Lv5 ≈ 3–4 minggu, Lv10 ≈ 2 bulan, Lv20 ≈ 4 bulan.

## Momen naik level
Layar penuh: animasi evolusi + item baru + tombol "Pamer" (kartu pamer).

## Implementasi
- XP atomik (RPC `tambah_xp`), **tapi BELUM aman buat hadiah** — lihat Koreksi 1.
- `src/lib/hadiah-level.ts` = daftar hadiah; unlock dihitung dari level (tanpa tabel baru).
- Kolom baru: `profiles.kostum`.
- Aset: gambar lewat brief Claude Design / Codex (jangan dikarang Claude).
  - Tahap 1: 5 wujud (Beranda + avatar) + gelar + bingkai kartu pamer.
  - Tahap 2: aksesori (harus pas di TIAP pose Honix → berat) + tema warna.

## Ditunda
Leaderboard/liga mingguan → bareng multiplayer setelah user banyak.

## Prasyarat
Kerjain setelah iPaymu lolos.

## Koreksi (4 Des)
1. **Celah XP → Pro gratis.** `tambah_xp` bisa dipanggil dari browser, maks 1000/panggilan,
   jumlah panggilan gak dibatasi. `xp_claimed` cuma ada di Analisis Foto (fitur udah dibuang).
   Selama XP cuma angka: gak masalah. Begitu XP = hari Pro: wajib
   (a) batas XP per hari di database, (b) hadiah Pro dikasih server, bukan browser.
2. **1 hari Pro/bulan kekecilan** buat bikin ketagihan → ganti jadi 3 hari tiap ganti gelar (di atas).
3. **Level pertama kelamaan** (±6 hari ke Lv2). Level awal dibikin lebih murah biar Lv2
   kejadian di hari pertama. Efek: level user lama ikut naik.
4. **Hadiah Pro jangan lewat trial mentah** — banner "Trial mau habis" langsung nongol.
5. **Desain berat** — dipecah 2 tahap (lihat Implementasi).

## Catatan terkait
"Prediksi lulus" (kalau ujian hari ini) **udah ada & live**: Perkiraan skor
(`src/components/kurikulum/Perkiraan.tsx`) — per bagian + tren, di Beranda (mini) & tab Progres,
muncul setelah 150 jawaban. Bentuknya skor vs nilai lulus, bukan "peluang %".

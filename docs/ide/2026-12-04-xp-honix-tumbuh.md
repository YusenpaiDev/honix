# Ide — XP jadi apa? "Honix tumbuh bareng kamu"

Status: **IDE / draf** (rancangan Claude, ide asli owner hilang — koreksi kalau beda)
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
Tiap 5 level = 1 hari Pro, maks 3 hari/bulan. User Pro dapet kosmetik eksklusif.
Pakai sistem trial yang udah ada.

## Hitungan
±175 XP/hari (1 set 20 soal 70% = 145 + misi 30) → 1 level ≈ 6 hari.
Lv5 ≈ 3–4 minggu, Lv10 ≈ 2 bulan, Lv20 ≈ 4 bulan.

## Momen naik level
Layar penuh: animasi evolusi + item baru + tombol "Pamer" (kartu pamer).

## Implementasi
- XP udah atomik (RPC `tambah_xp`, `xp_claimed`).
- `src/lib/hadiah-level.ts` = daftar hadiah; unlock dihitung dari level (tanpa tabel baru).
- Kolom baru: `profiles.kostum`.
- Aset: 5 wujud Honix + aksesori (desain owner).

## Ditunda
Leaderboard/liga mingguan → bareng multiplayer setelah user banyak.

## Prasyarat
Kerjain setelah iPaymu lolos.

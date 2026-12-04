# Ide — "Belum Paham?" (Jelasin Lebih Mudah)

Status: **IDE** (belum dikerjain) · Dicatat: 3 Des 2026

## Masalah
Pembahasan soal kadang masih susah dimengerti (istilah grammar, kanji, nuansa).
User harus mikir sendiri mau nanya apa ke Tanya Sensei — banyak yang males/bingung,
akhirnya skip dan gak paham.

## Ide
Di bawah tiap pembahasan ada tombol **"Belum paham?" (ikon dari `IkonHonix`, BUKAN emoji)**. Tiap kali diklik,
penjelasannya turun satu level jadi lebih gampang:

| Level | Gaya | Contoh untuk 〜ばかり |
|---|---|---|
| 1. Normal | Pembahasan biasa | "〜たばかり = baru saja selesai…" |
| 2. Lebih simpel | Bahasa sehari-hari, tanpa istilah grammar | "Dipakai kalau kejadiannya BARU BANGET kelar." |
| 3. Analogi | Perumpamaan kehidupan nyata | "Kayak roti yang baru keluar oven — masih anget." |
| 4. Bandingin | Tabel beda sama pola yang mirip | ばかり vs ところ vs たて |
| 5. Contoh banyak | 3–5 kalimat + arti, dari gampang ke susah | |

Plus pilihan cepat (chip, tiap chip pakai ikon `IkonHonix` — jangan emoji):
- Jelasin kayak ke anak SD
- Bedanya sama yang mirip apa?
- Kasih contoh lain
- Kenapa jawaban gua salah?

## Kenapa bagus
- **Retensi**: user yang bingung gak langsung kabur.
- **Diferensiasi**: buku/latihan offline gak bisa "jelasin ulang" — cocok sama
  narasi `OfflineVsHonix`.
- **Monetisasi**: level 1–2 gratis, level 3+ / chip = Premium (atau kuota harian).
- **Data**: catat topik yang sering di-"Belum paham?" → tau materi mana yang
  pembahasannya perlu diperbaiki / dibikinin materi khusus.

## Implementasi (kasar)
- Pakai ulang `/api/chat` + `suruh("tanya", …)` yang udah dipakai Latihan Kilat
  & `SeleksiAksi` — tinggal prompt template per level.
- Cache jawaban per (soal_id, level) di Supabase → soal yang sama gak manggil AI
  dua kali (hemat biaya).
- Tabel log: `user_id, soal_id, level, chip, created_at` buat statistik.

## Pertanyaan terbuka
- Gratis berapa kali per hari?
- Level di-cache global (semua user dapet jawaban sama) atau personal?
- Muncul juga di Kamus / Materi Bunpou, atau soal dulu aja?

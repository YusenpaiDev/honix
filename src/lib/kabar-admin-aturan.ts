/* Aturan murni notif admin ke Discord — tanpa fetch/env/alias "@/", biar bisa
   dites di tests/kabar-admin.test.mjs. Pengirimnya di kabar-admin.ts. */

export type KabarBayar =
  | { jenis: "lunas"; paket: string; harga: number; orderId: string; sampai: string | null }
  | { jenis: "aktivasi-gagal"; paket: string; harga: number; orderId: string; pesan: string }
  | { jenis: "nominal-beda"; paket: string; harga: number; dibayar: number; orderId: string }
  | { jenis: "ditolak-gateway"; paket: string; harga: number; orderId: string; pesan: string };

const rp = (n: number) => "Rp" + Math.round(n).toLocaleString("id-ID");
/* Teks dari luar (pesan error gateway) dipotong & dibersihin dari backtick
   biar gak ngerusak format atau bikin pesan raksasa. */
const bersih = (s: string, maks = 300) => s.replace(/`/g, "'").slice(0, maks);

export function teksKabar(k: KabarBayar): string {
  switch (k.jenis) {
    case "lunas":
      return `💰 **Pembayaran masuk** — ${k.paket} ${rp(k.harga)}\n` +
        `Pro aktif ${k.sampai ? `sampai ${k.sampai.slice(0, 10)}` : "selamanya"} · \`${k.orderId}\``;
    case "aktivasi-gagal":
      return `🚨 **Uang masuk tapi Pro GAGAL nyala** — ${k.paket} ${rp(k.harga)} · \`${k.orderId}\`\n` +
        `iPaymu bakal kirim ulang otomatis. Kalau notif ini muncul terus, cek /admin.\n> ${bersih(k.pesan)}`;
    case "nominal-beda":
      return `⚠️ **Nominal gak cocok** — ${k.paket}: dibayar ${rp(k.dibayar)}, harga ${rp(k.harga)} · \`${k.orderId}\`\n` +
        `Transaksi ditandai gagal, Pro gak dinyalain. Cek manual di dashboard iPaymu.`;
    case "ditolak-gateway":
      return `⚠️ **iPaymu nolak bikin transaksi** — ${k.paket} ${rp(k.harga)} · \`${k.orderId}\`\n` +
        `Pembeli gak bisa bayar sampai ini beres.\n> ${bersih(k.pesan)}`;
  }
}

/** Cuma URL webhook Discord asli yang dipakai — salah isi env gak bikin server nembak ke mana-mana. */
export function webhookSah(url: string | undefined | null): url is string {
  return !!url && /^https:\/\/(?:discord\.com|discordapp\.com|ptb\.discord\.com|canary\.discord\.com)\/api\/webhooks\/\d+\/[\w-]+$/.test(url.trim());
}

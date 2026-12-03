import { teksKabar, webhookSah, type KabarBayar } from "./kabar-admin-aturan";

/**
 * Notif ke channel Discord admin (env DISCORD_WEBHOOK_ADMIN, Secret di Vercel).
 * Gak di-set → diem aja. Dipanggil dari jalur pembayaran, jadi APA PUN yang
 * terjadi di sini (Discord down, lambat, URL salah) gak boleh ngelempar error
 * atau nahan respons lebih dari ~3 detik.
 */
export async function kabarAdmin(k: KabarBayar): Promise<void> {
  const url = process.env.DISCORD_WEBHOOK_ADMIN?.trim();
  if (!webhookSah(url)) return;
  try {
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: teksKabar(k), allowed_mentions: { parse: [] } }),
      signal: AbortSignal.timeout(3000),
    });
  } catch (e) {
    console.warn("[kabar-admin] gagal kirim ke Discord:", e instanceof Error ? e.message : e);
  }
}

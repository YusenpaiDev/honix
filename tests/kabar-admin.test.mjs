import test from 'node:test';
import assert from 'node:assert/strict';
import { teksKabar, webhookSah } from '../src/lib/kabar-admin-aturan.ts';

test('paid: shows package, rupiah price, expiry date and order id', () => {
  const t = teksKabar({ jenis: 'lunas', paket: 'Pro Bulanan', harga: 129000, orderId: 'PRO-1', sampai: '2027-01-03T10:00:00Z' });
  assert.match(t, /Pembayaran masuk/);
  assert.match(t, /Rp129\.000/);
  assert.match(t, /sampai 2027-01-03/);
  assert.match(t, /PRO-1/);
});

test('lifetime purchase says "selamanya"', () => {
  assert.match(teksKabar({ jenis: 'lunas', paket: 'Lifetime', harga: 1490000, orderId: 'L-1', sampai: null }), /selamanya/);
});

test('activation failure and gateway rejection are flagged loudly, with outside text cleaned', () => {
  assert.match(teksKabar({ jenis: 'aktivasi-gagal', paket: 'Pro', harga: 129000, orderId: 'X', pesan: 'rpc error' }), /GAGAL/);
  const t = teksKabar({ jenis: 'ditolak-gateway', paket: 'Pro', harga: 129000, orderId: 'X', pesan: '```Invalid IP```' + 'a'.repeat(1000) });
  assert.match(t, /iPaymu nolak/);
  assert.ok(!t.includes('```'));
  assert.ok(t.length < 600);
});

test('amount mismatch shows both amounts', () => {
  const t = teksKabar({ jenis: 'nominal-beda', paket: 'Pro', harga: 129000, dibayar: 1000, orderId: 'X' });
  assert.match(t, /Rp1\.000/);
  assert.match(t, /Rp129\.000/);
});

test('only real Discord webhook URLs are accepted', () => {
  assert.ok(webhookSah('https://discord.com/api/webhooks/123456/abc_DEF-ghi'));
  assert.ok(webhookSah('https://discordapp.com/api/webhooks/1/x'));
  assert.ok(!webhookSah(undefined));
  assert.ok(!webhookSah(''));
  assert.ok(!webhookSah('http://discord.com/api/webhooks/1/x'));
  assert.ok(!webhookSah('https://evil.com/api/webhooks/1/x'));
  assert.ok(!webhookSah('https://discord.com.evil.com/api/webhooks/1/x'));
});

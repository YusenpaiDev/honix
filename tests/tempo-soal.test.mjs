import test from 'node:test';
import assert from 'node:assert/strict';
import { STRATEGI } from '../src/lib/strategi-ujian.ts';
import { menitEmber, rencanaTempo, tempoSaatIni, catatDetikSoal, laporanWaktu, formatDetik } from '../src/lib/tempo-soal.ts';

const set = (n, cat) => Array(n).fill(cat);
/* Kira-kira komposisi 筆記 N2: 文字語彙 ~30, 文法 ~22, 読解 ~20. */
const N2 = [...set(15, '文字'), ...set(15, '語彙'), ...set(22, '文法'), ...set(20, '読解')];

test('bucket minutes add up to the official written-exam time for every level', () => {
  for (const [lv, L] of Object.entries(STRATEGI)) {
    const m = menitEmber(L.waktu);
    const resmi = L.waktu.filter(b => b.c !== 'choukai').reduce((n, b) => n + b.m, 0);
    assert.equal(m.mojigoi + m.bunpou + m.dokkai + m.cek, resmi, lv);
    assert.ok(m.mojigoi > 0 && m.bunpou > 0 && m.dokkai > 0, lv);
  }
});

test('a full N2 set gets the real 105-minute limit, reading gets the most time per question', () => {
  const r = rencanaTempo(STRATEGI.N2.waktu, N2);
  assert.ok(Math.abs(r.totalDetik - 105 * 60) <= 60, `total ${r.totalDetik}`);
  assert.ok(r.perSoal[60] > r.perSoal[40] && r.perSoal[40] > r.perSoal[0]);
});

test('a short set is capped instead of getting a whole block per question', () => {
  const r = rencanaTempo(STRATEGI.N2.waktu, set(5, '読解'));
  assert.ok(r.perSoal.every(d => d <= 480));
  assert.ok(r.totalDetik < 50 * 60);
});

test('sets that are mostly listening or uncategorised get no tempo', () => {
  assert.equal(rencanaTempo(STRATEGI.N3.waktu, set(10, '聴解')), null);
  assert.equal(rencanaTempo(STRATEGI.N3.waktu, ['文法', '文法']), null);
});

test('tempo: fast, on pace, slow', () => {
  const r = { perSoal: [60, 60, 60, 60], totalDetik: 240 };
  assert.equal(tempoSaatIni(r, [0, 1], 60).status, 'cepat');
  assert.equal(tempoSaatIni(r, [0, 1], 150).status, 'pas');
  const l = tempoSaatIni(r, [0], 300);
  assert.equal(l.status, 'lambat');
  assert.equal(l.selisih, 180);
  assert.equal(tempoSaatIni(r, [], 30).status, 'pas'); // soal pertama masih dalam jatah
});

test('time per question is recorded once, from the previous answer', () => {
  let d = catatDetikSoal({}, 0, 50, 0);
  d = catatDetikSoal(d, 1, 130, 50);
  assert.deepEqual(d, { 0: 50, 1: 80 });
  assert.equal(catatDetikSoal(d, 1, 999, 130), d); // ganti jawaban gak dicatat ulang
  assert.equal(catatDetikSoal(d, 2, 130, 130), d); // timer mati → 0 detik, gak dicatat
});

test('report sums per bucket and lists the slowest questions vs their target', () => {
  const kat = ['文法', '文法', '読解', '読解'];
  const r = { perSoal: [60, 60, 200, 200], totalDetik: 520 };
  const lap = laporanWaktu(r, kat, { 0: 50, 1: 200, 2: 190, 3: 500 });
  assert.equal(lap.pakai, 940);
  assert.equal(lap.target, 520);
  assert.deepEqual(lap.lambat.map(x => x.qi), [3, 1]);
  assert.equal(laporanWaktu(r, kat, { 0: 50 }), null);
});

test('format', () => {
  assert.equal(formatDetik(75), '1:15');
  assert.equal(formatDetik(3725), '1:02:05');
  assert.equal(formatDetik(-5), '0:00');
});

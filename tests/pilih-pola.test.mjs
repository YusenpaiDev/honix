import test from 'node:test';
import assert from 'node:assert/strict';
import { urutkanPola, pilihContoh, catatJejak, bacaJejak, baruKeluar } from '../src/lib/pilih-pola.ts';

const tetap = a => a.slice();
const P = (n, s) => ({ n, s });
const opsi = (jejak, extra = {}) => ({ nama: p => p.n, status: p => p.s, jejak, hariIni: '2026-12-05', jumlah: 4, acak: tetap, ...extra });

test('wrong patterns are capped so the rest of the set is fresh material', () => {
  const pola = [P('a', 'wrong'), P('b', 'wrong'), P('c', 'wrong'), P('d', 'new'), P('e', 'new'), P('f', 'seen')];
  const out = urutkanPola(pola, opsi({}, { maksSalah: 2 })).map(p => p.n);
  assert.deepEqual(out, ['a', 'b', 'f', 'd']);
});

test('patterns shown in the last 2 days go to the back, even if they are wrong', () => {
  const pola = [P('a', 'wrong'), P('b', 'new'), P('c', 'new'), P('d', 'new'), P('e', 'new')];
  const jejak = { a: { t: '2026-12-04', c: 0 }, b: { t: '2026-12-05', c: 0 } };
  const out = urutkanPola(pola, opsi(jejak)).map(p => p.n);
  assert.deepEqual(out, ['c', 'd', 'e', 'a']);
  assert.equal(baruKeluar(jejak, 'a', '2026-12-07'), false); // 3 hari lalu → segar lagi
});

test('when only recent patterns are left, they still fill the set', () => {
  const pola = [P('a', 'new'), P('b', 'new')];
  const jejak = { a: { t: '2026-12-05', c: 0 }, b: { t: '2026-12-05', c: 0 } };
  assert.equal(urutkanPola(pola, opsi(jejak)).length, 2);
});

test('example sentences rotate: never the same one twice in a row when there is a choice', () => {
  const ex = [{ jp: 'AあげくB', highlight: 'あげく' }, { jp: 'CあげくD', highlight: 'あげく' }, { jp: 'rusak', highlight: 'x' }];
  for (const r of [0, 0.4, 0.99]) assert.equal(pilihContoh(ex, 0, () => r), 1);
  assert.equal(pilihContoh([ex[0]], 0, () => 0.5), 0); // cuma satu → tetap dipakai
  assert.equal(pilihContoh([ex[2]], undefined, () => 0), -1);
});

test('history keeps today, drops entries older than 14 days, survives junk', () => {
  const j = catatJejak({ lama: { t: '2026-11-01', c: 0 }, kemarin: { t: '2026-12-04', c: 1 } }, [{ nama: 'x', c: 2 }], '2026-12-05');
  assert.deepEqual(j, { kemarin: { t: '2026-12-04', c: 1 }, x: { t: '2026-12-05', c: 2 } });
  assert.deepEqual(bacaJejak('oops'), {});
  assert.deepEqual(bacaJejak('[1]'), {});
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { bacaWaktu, gabungWaktu, kunciWaktu } from '../src/lib/waktu-lokal.ts';

test('reads a valid backup and drops junk entries', () => {
  assert.deepEqual(bacaWaktu('{"d":125.7,"s":{"0":40,"3":85,"x":9,"4":-1}}'), { d: 125, s: { 0: 40, 3: 85 } });
});

test('broken or foreign storage is ignored', () => {
  for (const m of [null, '', 'oops', '{"d":"12"}', '{"d":-3}', '[]']) assert.equal(bacaWaktu(m), null, String(m));
});

test('device backup wins only when it is further along (closed tab after last save)', () => {
  const db = { d: 1200, s: { 0: 50 } };
  assert.deepEqual(gabungWaktu(db, { d: 1680, s: { 0: 50, 1: 300 } }), { d: 1680, s: { 0: 50, 1: 300 } });
  assert.equal(gabungWaktu(db, { d: 900, s: {} }), db); // dikerjain di HP lain lebih jauh
  assert.equal(gabungWaktu(db, null), db);
});

test('one key per session', () => {
  assert.equal(kunciWaktu('abc'), 'honix:waktu:abc');
});

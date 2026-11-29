import test from 'node:test';
import assert from 'node:assert/strict';
import { deteksiPerangkat, diHp } from '../src/lib/pasang-aturan.ts';

const UA = {
  iphoneSafari: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1',
  iphoneChrome: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/131.0.6778.73 Mobile/15E148 Safari/604.1',
  iphoneIG: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Instagram 357.0.0.25.101',
  ipadDesktopMode: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15',
  androidChrome: 'Mozilla/5.0 (Linux; Android 14; SM-A546E) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36',
  androidWebview: 'Mozilla/5.0 (Linux; Android 14; SM-A546E; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/131.0.0.0 Mobile Safari/537.36',
  androidTikTok: 'Mozilla/5.0 (Linux; Android 14; SM-A546E) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36 musical_ly_2023',
  macSafari: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15',
  macChrome: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  winEdge: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 Edg/131.0.0.0',
};

test('iPhone: Safari gets the guide, other browsers and in-app views are sent to Safari', () => {
  assert.equal(deteksiPerangkat(UA.iphoneSafari), 'ios');
  assert.equal(deteksiPerangkat(UA.iphoneChrome), 'ios-lain');
  assert.equal(deteksiPerangkat(UA.iphoneIG), 'ios-lain');
});

test('iPad in desktop mode is told apart from a Mac by touch points', () => {
  assert.equal(deteksiPerangkat(UA.ipadDesktopMode, 'MacIntel', 5), 'ios');
  assert.equal(deteksiPerangkat(UA.macSafari, 'MacIntel', 0), 'macsafari');
});

test('Android: Chrome installs directly, webviews and in-app browsers are sent to Chrome', () => {
  assert.equal(deteksiPerangkat(UA.androidChrome), 'android');
  assert.equal(deteksiPerangkat(UA.androidWebview), 'android-app');
  assert.equal(deteksiPerangkat(UA.androidTikTok), 'android-app');
});

test('desktop Chrome/Edge (Mac or Windows) count as desktop, not Safari', () => {
  assert.equal(deteksiPerangkat(UA.macChrome, 'MacIntel', 0), 'desktop');
  assert.equal(deteksiPerangkat(UA.winEdge, 'Win32', 0), 'desktop');
});

test('phone vs laptop wording', () => {
  assert.ok(diHp('android') && diHp('ios') && diHp('ios-lain') && diHp('android-app'));
  assert.ok(!diHp('desktop') && !diHp('macsafari'));
});

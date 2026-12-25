import test from 'node:test';
import assert from 'node:assert/strict';
import { lastik, lastikKarsilastir } from './hesap.js';

test('lastik ölçüsü', () => {
  assert.equal(lastik('205/55 R16').cap.toFixed(1), '631.9');
  assert.equal(lastik('225/45r17').cap.toFixed(1), '634.3');
  assert.equal(lastik('abc'), null);
  assert.equal(lastikKarsilastir('205/55 R16', '225/45 R17').fark.toFixed(2), '0.38');
});

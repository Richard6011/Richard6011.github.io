import test from 'node:test';
import assert from 'node:assert/strict';
import {bubble} from '../src/fountain-sound.js';

test('气泡参数落在可听且不刺耳的范围内', () => {
  for (const r of [0, .25, .5, .75, .999]) {
    const p = bubble(() => r);
    assert.ok(p.freq >= 500 && p.freq <= 2300, `freq ${p.freq}`);
    assert.ok(p.duration >= .016 && p.duration <= .08, `duration ${p.duration}`);
    assert.ok(p.rise > 1.3 && p.rise < 2.3);
    assert.ok(p.amp > 0 && p.amp < .07);
    assert.ok(Math.abs(p.pan) <= .7);
  }
});

test('大气泡比小气泡音低且更长', () => {
  let i = 0;
  const small = bubble(() => [0, .5, .5, .5, .5][i++]);
  i = 0;
  const big = bubble(() => [1, .5, .5, .5, .5][i++]);
  assert.ok(big.freq < small.freq);
  assert.ok(big.duration > small.duration);
});

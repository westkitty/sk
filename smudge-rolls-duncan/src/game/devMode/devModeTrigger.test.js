import assert from 'node:assert/strict';
import test from 'node:test';
import { createClickWindowCounter } from './devModeTrigger.js';

test('activates on five clicks inside the configured window', () => {
  const counter = createClickWindowCounter({ requiredClicks: 5, windowMs: 3000 });

  assert.equal(counter.recordClick(1000), false);
  assert.equal(counter.recordClick(1500), false);
  assert.equal(counter.recordClick(2000), false);
  assert.equal(counter.recordClick(2500), false);
  assert.equal(counter.recordClick(2999), true);
});

test('resets clicks that fall outside the configured window', () => {
  const counter = createClickWindowCounter({ requiredClicks: 5, windowMs: 3000 });

  assert.equal(counter.recordClick(1000), false);
  assert.equal(counter.recordClick(1500), false);
  assert.equal(counter.recordClick(2000), false);
  assert.equal(counter.recordClick(6001), false);
  assert.equal(counter.recordClick(6100), false);
  assert.equal(counter.recordClick(6200), false);
  assert.equal(counter.recordClick(6300), false);
  assert.equal(counter.recordClick(6400), true);
});

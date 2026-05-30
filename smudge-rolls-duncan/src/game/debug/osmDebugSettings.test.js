import assert from 'node:assert/strict';
import test from 'node:test';
import { getOsmDebugSettings } from './osmDebugSettings.js';

test('defaults are all off and fallback correctly', () => {
  const settings = getOsmDebugSettings('');
  assert.equal(settings.showBuildings, false);
  assert.equal(settings.showRoads, false);
  assert.equal(settings.showFootprints, false);
  assert.equal(settings.showStats, false);
  assert.equal(settings.limit, 2500);
  assert.equal(settings.opacity, 0.25);
  assert.equal(settings.yOffset, 0.15);
});

test('osmDebug=1 enables showBuildings', () => {
  const settings = getOsmDebugSettings('?osmDebug=1');
  assert.equal(settings.showBuildings, true);
  assert.equal(settings.showRoads, false);
});

test('osmRoads=1 enables showRoads', () => {
  const settings = getOsmDebugSettings('?osmRoads=1');
  assert.equal(settings.showBuildings, false);
  assert.equal(settings.showRoads, true);
});

test('osmFootprints=1 enables showFootprints', () => {
  const settings = getOsmDebugSettings('?osmFootprints=1');
  assert.equal(settings.showFootprints, true);
});

test('osmStats=1 enables showStats', () => {
  const settings = getOsmDebugSettings('?osmStats=1');
  assert.equal(settings.showStats, true);
});

test('numeric params clamp correctly within boundaries', () => {
  // Test lower bounds clamping
  const settingsMin = getOsmDebugSettings('?osmLimit=-100&osmOpacity=0.01&osmYOffset=0.005');
  assert.equal(settingsMin.limit, 0);
  assert.equal(settingsMin.opacity, 0.05);
  assert.equal(settingsMin.yOffset, 0.01);

  // Test upper bounds clamping
  const settingsMax = getOsmDebugSettings('?osmLimit=9999&osmOpacity=0.99&osmYOffset=5.5');
  assert.equal(settingsMax.limit, 5000);
  assert.equal(settingsMax.opacity, 0.8);
  assert.equal(settingsMax.yOffset, 2.0);
});

test('invalid numeric params fall back safely', () => {
  const settings = getOsmDebugSettings('?osmLimit=abc&osmOpacity=xyz&osmYOffset=foo');
  assert.equal(settings.limit, 2500);
  assert.equal(settings.opacity, 0.25);
  assert.equal(settings.yOffset, 0.15);
});

test('combined query works perfectly', () => {
  const settings = getOsmDebugSettings('?osmDebug=1&osmRoads=1&osmFootprints=1&osmStats=1&osmLimit=500&osmOpacity=0.4&osmYOffset=0.25');
  assert.equal(settings.showBuildings, true);
  assert.equal(settings.showRoads, true);
  assert.equal(settings.showFootprints, true);
  assert.equal(settings.showStats, true);
  assert.equal(settings.limit, 500);
  assert.equal(settings.opacity, 0.4);
  assert.equal(settings.yOffset, 0.25);
});

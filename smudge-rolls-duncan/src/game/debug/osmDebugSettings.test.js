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

test('calibration settings parse and clamp correctly', () => {
  // Test defaults
  const settingsDef = getOsmDebugSettings('');
  assert.equal(settingsDef.offsetX, 0);
  assert.equal(settingsDef.offsetZ, 0);
  assert.equal(settingsDef.scale, 1.0);
  assert.equal(settingsDef.rotateDeg, 0);

  // Test custom values within bounds
  const settingsVal = getOsmDebugSettings('?osmOffsetX=10.5&osmOffsetZ=-22.3&osmScale=1.15&osmRotateDeg=45');
  assert.equal(settingsVal.offsetX, 10.5);
  assert.equal(settingsVal.offsetZ, -22.3);
  assert.equal(settingsVal.scale, 1.15);
  assert.equal(settingsVal.rotateDeg, 45);

  // Test clamp minimum bounds
  const settingsMin = getOsmDebugSettings('?osmOffsetX=-300&osmOffsetZ=-500&osmScale=0.1&osmRotateDeg=-200');
  assert.equal(settingsMin.offsetX, -200);
  assert.equal(settingsMin.offsetZ, -200);
  assert.equal(settingsMin.scale, 0.5);
  assert.equal(settingsMin.rotateDeg, -180);

  // Test clamp maximum bounds
  const settingsMax = getOsmDebugSettings('?osmOffsetX=400&osmOffsetZ=600&osmScale=3.5&osmRotateDeg=270');
  assert.equal(settingsMax.offsetX, 200);
  assert.equal(settingsMax.offsetZ, 200);
  assert.equal(settingsMax.scale, 2.0);
  assert.equal(settingsMax.rotateDeg, 180);

  // Test invalid entries fall back safely
  const settingsInvalid = getOsmDebugSettings('?osmOffsetX=abc&osmOffsetZ=xyz&osmScale=foo&osmRotateDeg=bar');
  assert.equal(settingsInvalid.offsetX, 0);
  assert.equal(settingsInvalid.offsetZ, 0);
  assert.equal(settingsInvalid.scale, 1.0);
  assert.equal(settingsInvalid.rotateDeg, 0);
});

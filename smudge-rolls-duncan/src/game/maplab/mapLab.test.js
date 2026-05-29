import assert from 'node:assert/strict';
import test from 'node:test';
import {
  MAPLAB_BOUNDS,
  MAPLAB_LANDMARKS,
  MAPLAB_PARKS,
  MAPLAB_ROADS,
  MAPLAB_ROUTES,
  MAPLAB_SOURCE_STATUS,
  MAPLAB_WATER,
  MAPLAB_ZONES,
  isMapLabEnabled,
  validateMapLabData
} from './mapLabData.js';

test('map lab mode parser detects only mapLab=1', () => {
  assert.equal(isMapLabEnabled(''), false);
  assert.equal(isMapLabEnabled('?mapLab=0'), false);
  assert.equal(isMapLabEnabled('?mapLab=1'), true);
  assert.equal(isMapLabEnabled('?foo=bar&mapLab=1'), true);
  assert.equal(isMapLabEnabled('?approvedMapPreview=1'), false);
});

test('map lab data exports every required planning group', () => {
  assert.ok(MAPLAB_BOUNDS);
  assert.ok(Array.isArray(MAPLAB_ROUTES));
  assert.ok(Array.isArray(MAPLAB_ROADS));
  assert.ok(Array.isArray(MAPLAB_WATER));
  assert.ok(Array.isArray(MAPLAB_PARKS));
  assert.ok(Array.isArray(MAPLAB_LANDMARKS));
  assert.ok(Array.isArray(MAPLAB_ZONES));
  assert.ok(MAPLAB_SOURCE_STATUS);
});

test('every map lab geometry group has source metadata', () => {
  const result = validateMapLabData();
  assert.deepEqual(result.missingMetadata, []);
});

test('placeholder geometry is not mislabeled as sourced', () => {
  const result = validateMapLabData();
  assert.deepEqual(result.placeholderMislabels, []);
});

test('every map lab coordinate is finite', () => {
  const result = validateMapLabData();
  assert.deepEqual(result.invalidCoordinates, []);
});

test('map lab contains blue, orange, and pink route bands', () => {
  const colors = new Set(MAPLAB_ROUTES.map((route) => route.color));
  assert.ok(colors.has('blue'));
  assert.ok(colors.has('orange'));
  assert.ok(colors.has('pink'));
});

test('map lab contains Stoneridge and Downtown anchors', () => {
  const ids = new Set(MAPLAB_LANDMARKS.map((landmark) => landmark.id));
  assert.ok(ids.has('stoneridge_house'));
  assert.ok(ids.has('city_square_farmers_market'));
});

test('normal gameplay remains default when no map lab query param exists', () => {
  assert.equal(isMapLabEnabled(''), false);
  assert.equal(isMapLabEnabled('?approvedMapPreview=1'), false);
});

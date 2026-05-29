import assert from 'node:assert/strict';
import test from 'node:test';
import { APPROVED_ANCHORS, APPROVED_ROUTES, APPROVED_ZONES, getApprovedAnchor, getApprovedRoute, getApprovedZone } from './approvedMapLayout.js';

test('approvedMapLayout APPROVED_ANCHORS has all required anchors and matches conversions', () => {
  const required = ['city_square', 'train_station', 'duncan_garage', 'community_centre', 'giant_hockey_stick', 'stoneridge_duplex'];

  for (const id of required) {
    const anchor = getApprovedAnchor(id);
    assert.ok(anchor, `Missing required anchor: ${id}`);
    assert.equal(anchor.id, id);
    assert.ok(typeof anchor.lat === 'number');
    assert.ok(typeof anchor.lon === 'number');
    assert.ok(Array.isArray(anchor.position) || typeof anchor.position === 'object');
  }

  // Double check conversions are mapped inside position offsets within tolerance
  const station = getApprovedAnchor('train_station');
  assert.ok(Math.abs(station.position.x - (-523.7)) <= 0.15);
  assert.ok(Math.abs(station.position.z - (-62.3)) <= 0.15);

  const duplex = getApprovedAnchor('stoneridge_duplex');
  assert.ok(Math.abs(duplex.position.x - (-1173.6)) <= 0.15);
  assert.ok(Math.abs(duplex.position.z - (-1703.2)) <= 0.15);
});

test('approvedMapLayout APPROVED_ROUTES defines expected routes and flags stubs', () => {
  const routes = ['blue_residential', 'orange_athletic', 'pink_downtown'];

  for (const id of routes) {
    const route = getApprovedRoute(id);
    assert.ok(route, `Missing required route: ${id}`);
    assert.equal(route.sourceStatus, 'placeholder');
    assert.equal(route.needsVerification, true);
    assert.ok(route.segments.length > 0);
  }
});

test('approvedMapLayout APPROVED_ZONES defines correct zones and roles', () => {
  const zones = ['zone_stoneridge', 'zone_cvt_trails', 'zone_sportsplex', 'zone_downtown'];

  for (const id of zones) {
    const zone = getApprovedZone(id);
    assert.ok(zone, `Missing required zone: ${id}`);
    assert.ok(zone.center.length === 3);
    assert.ok(zone.size.length === 2);
    assert.ok(typeof zone.role === 'string');
  }
});

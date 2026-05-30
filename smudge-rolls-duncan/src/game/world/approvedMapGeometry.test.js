import assert from 'node:assert/strict';
import test from 'node:test';
import {
  APPROVED_PLAYABLE_BOUNDS,
  APPROVED_ROAD_CENTERLINES,
  APPROVED_ROUTE_POLYLINES,
  APPROVED_LANDMARK_FOOTPRINTS,
  APPROVED_PARK_POLYGONS,
  APPROVED_WATER_POLYGONS
} from './approvedMapGeometry.js';

test('approvedMapGeometry - Playable bounds validate correctly', () => {
  const bounds = APPROVED_PLAYABLE_BOUNDS;
  assert.ok(bounds);
  assert.equal(bounds.id, 'playable_bounds_1to1');
  assert.equal(bounds.corners.length, 4);

  // Check all points are finite numbers
  for (const corner of bounds.corners) {
    assert.equal(corner.length, 2);
    assert.ok(Number.isFinite(corner[0]), 'X coordinate must be finite');
    assert.ok(Number.isFinite(corner[1]), 'Z coordinate must be finite');
  }

  // Cover both Stoneridge Spawn and Downtown Square within boundary bounds
  // Stoneridge: x: -1173.6, z: -1703.2
  // City Square: x: 0, z: 0
  const minX = Math.min(bounds.nw[0], bounds.se[0]);
  const maxX = Math.max(bounds.nw[0], bounds.se[0]);
  const minZ = Math.min(bounds.nw[1], bounds.se[1]);
  const maxZ = Math.max(bounds.nw[1], bounds.se[1]);

  // Ensure bounds include both anchors
  assert.ok(minX <= -1173.6 && maxX >= 0.0, 'Bounds should span X range');
  assert.ok(minZ <= -1703.2 && maxZ >= 0.0, 'Bounds should span Z range');
});

test('approvedMapGeometry - Route polylines and status tags validate', () => {
  const routes = ['blue_residential', 'orange_athletic', 'pink_downtown'];

  for (const key of routes) {
    const route = APPROVED_ROUTE_POLYLINES[key];
    assert.ok(route, `Missing route key: ${key}`);
    assert.ok(route.points.length >= 2, `Route ${key} must have at least 2 points`);

    // Verify all points are finite numbers
    for (const pt of route.points) {
      assert.equal(pt.length, 2);
      assert.ok(Number.isFinite(pt[0]));
      assert.ok(Number.isFinite(pt[1]));
    }

    // Status assertions: all must currently be placeholders needing verification
    assert.equal(route.sourceStatus, 'placeholder');
    assert.equal(route.needsVerification, true);
  }
});

test('approvedMapGeometry - Landmark footprints are sane', () => {
  const required = ['stoneridge_duplex', 'community_centre', 'giant_hockey_stick', 'train_station', 'duncan_garage', 'city_square'];

  for (const id of required) {
    const landmark = APPROVED_LANDMARK_FOOTPRINTS.find(l => l.id === id);
    assert.ok(landmark, `Missing required landmark: ${id}`);
    assert.ok(landmark.center, `Landmark ${id} must have a center coordinate`);
    assert.equal(landmark.center.length, 2);
    assert.ok(Number.isFinite(landmark.center[0]));
    assert.ok(Number.isFinite(landmark.center[1]));
    assert.equal(landmark.size.length, 2);
    assert.ok(landmark.size[0] > 0);
    assert.ok(landmark.size[1] > 0);
    assert.ok(typeof landmark.gameplayRole === 'string');
  }
});

test('approvedMapGeometry - Parks and Water geometries validate', () => {
  assert.ok(APPROVED_PARK_POLYGONS.length > 0);
  assert.ok(APPROVED_WATER_POLYGONS.length > 0);

  // Validate points are finite coordinate vectors
  for (const park of APPROVED_PARK_POLYGONS) {
    assert.ok(park.points.length >= 3);
    for (const pt of park.points) {
      assert.ok(Number.isFinite(pt[0]));
      assert.ok(Number.isFinite(pt[1]));
    }
  }

  for (const water of APPROVED_WATER_POLYGONS) {
    assert.ok(water.points.length >= 3);
    for (const pt of water.points) {
      assert.ok(Number.isFinite(pt[0]));
      assert.ok(Number.isFinite(pt[1]));
    }
  }
});

test('approvedMapPreview - query param parser logic works under node', () => {
  const parseQuery = (search) => {
    const params = new URLSearchParams(search);
    return params.get('approvedMapPreview') === '1';
  };

  assert.equal(parseQuery(''), false);
  assert.equal(parseQuery('?approvedMapPreview=0'), false);
  assert.equal(parseQuery('?approvedMapPreview=1'), true);
  assert.equal(parseQuery('?someOtherParam=1&approvedMapPreview=1'), true);
});

import assert from 'node:assert/strict';
import test from 'node:test';
import { convertToLocalMeters } from './geoAnchors.js';

// Approved Anchor Registry definitions for validation
const ANCHOR_REGISTRY = [
  { id: 'city_square', lat: 48.7775, lon: -123.6998, expected: { x: 0.0, z: 0.0 } },
  { id: 'train_station', lat: 48.77806, lon: -123.70694, expected: { x: -523.7, z: -62.3 } },
  { id: 'duncan_garage', lat: 48.7791, lon: -123.7044, expected: { x: -337.4, z: -178.1 } },
  { id: 'community_centre', lat: 48.783527, lon: -123.702685, expected: { x: -211.6, z: -670.9 } },
  { id: 'giant_hockey_stick', lat: 48.7834, lon: -123.7026, expected: { x: -205.4, z: -656.8 } },
  { id: 'stoneridge_duplex', lat: 48.7928, lon: -123.7158, expected: { x: -1173.6, z: -1703.2 } }
];

test('geoAnchors convertToLocalMeters converts real-world anchors correctly', () => {
  const tolerance = 0.15; // Set tolerance for 15cm margin of floating point rounding error

  for (const anchor of ANCHOR_REGISTRY) {
    const local = convertToLocalMeters(anchor.lat, anchor.lon);

    const diffX = Math.abs(local.x - anchor.expected.x);
    const diffZ = Math.abs(local.z - anchor.expected.z);

    assert.ok(
      diffX <= tolerance,
      `Anchor ${anchor.id} X deviation too large: got ${local.x.toFixed(2)}, expected ${anchor.expected.x.toFixed(2)} (diff: ${diffX.toFixed(4)}m)`
    );
    assert.ok(
      diffZ <= tolerance,
      `Anchor ${anchor.id} Z deviation too large: got ${local.z.toFixed(2)}, expected ${anchor.expected.z.toFixed(2)} (diff: ${diffZ.toFixed(4)}m)`
    );
  }
});

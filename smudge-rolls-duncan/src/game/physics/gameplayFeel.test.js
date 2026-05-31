import assert from 'node:assert/strict';
import test from 'node:test';
import { PHYSICS } from '../constants.js';
import { collectDynamicItem } from './collectionSystem.js';
import * as THREE from 'three';
import { createPlayerState, stepKinematicPlayer, resolveStaticCollisions } from './kinematicPhysics.js';
import { getTerrainHeight } from '../world/mapLayout.js';

test('createPlayerState initializes state correctly', () => {
  const state = createPlayerState();
  assert.equal(state.radius, PHYSICS.START_RADIUS);
  assert.equal(state.collectedCount, 0);
  assert.equal(state.victory, false);
});

test('collectDynamicItem respects COLLECTION_RATIO and is more forgiving with higher ratio', () => {
  const player = {
    radius: 1.0,
    volume: 1.0,
    collectedCount: 0,
    collectedVolume: 0,
    collectedIconicIds: new Set(),
    lastCollectedName: '',
    victory: false,
    position: [0, 0, 0],
    quaternion: {
      premultiply: () => {},
      normalize: () => {},
      setFromAxisAngle: () => {},
      clone: () => ({ invert: () => {} })
    }
  };

  // Item with radius = 0.85 (between 0.82 and 0.92 of player radius)
  const item = {
    radius: 0.85,
    volumeContribution: 0.1,
    name: 'Test Box',
    collected: false,
    position: [0, 0, 0],
    scale: [1, 1, 1],
    rotation: [0, 0, 0]
  };

  // With PHYSICS.COLLECTION_RATIO = 0.92, it should successfully collect
  assert.equal(PHYSICS.COLLECTION_RATIO, 0.92);
  const success = collectDynamicItem(player, item);
  assert.equal(success, true);
  assert.equal(item.collected, true);
  assert.equal(player.collectedCount, 1);
});

test('collectDynamicItem rejects items larger than the threshold', () => {
  const player = {
    radius: 1.0,
    volume: 1.0,
    collectedCount: 0,
    collectedVolume: 0,
    collectedIconicIds: new Set(),
    lastCollectedName: '',
    victory: false,
    position: [0, 0, 0],
    quaternion: {
      premultiply: () => {},
      normalize: () => {},
      setFromAxisAngle: () => {},
      clone: () => ({ invert: () => {} })
    }
  };

  // Item with radius = 0.98 (greater than 0.92 of player radius)
  const item = {
    radius: 0.98,
    volumeContribution: 0.1,
    name: 'Large Box',
    collected: false,
    position: [0, 0, 0],
    scale: [1, 1, 1],
    rotation: [0, 0, 0]
  };

  const success = collectDynamicItem(player, item);
  assert.equal(success, false);
  assert.equal(item.collected, false);
  assert.equal(player.collectedCount, 0);
});

test('stepKinematicPlayer applies ACCELERATION and updates velocity', () => {
  const state = createPlayerState();
  state.velocity.set(0, 0, 0);
  const input = { x: 1, z: 0 };
  const dt = 0.016;

  // Let's run a single physics step with input in positive X
  stepKinematicPlayer(state, input, dt);

  // Velocity X should be greater than 0 due to ACCELERATION
  assert.ok(state.velocity.x > 0);
  // The magnitude of velocity X should be approximately ACCELERATION * dt damped
  const expectedVelocity = PHYSICS.ACCELERATION * dt;
  assert.ok(state.velocity.x <= expectedVelocity);
});

test('resolveStaticCollisions resolves wall contact and preserves sliding', () => {
  const currentPos = new THREE.Vector3(5, 0, 15);
  const proposedPos = new THREE.Vector3(10.5, 0, 15); // Expands minX (10) - radius (1) = 9
  const velocity = new THREE.Vector3(5, 0, 2);
  const radius = 1;
  const collider = {
    id: "test_wall",
    min: [10, 0, 10],
    max: [20, 8, 20],
    blocksUntilRadius: 5
  };

  const { resolvedPosition, resolvedVelocity } = resolveStaticCollisions(
    currentPos,
    proposedPos,
    velocity,
    radius,
    [collider]
  );

  // Assert resolved X is pushed back to expanded minX (which is 10 - 1 = 9)
  assert.equal(resolvedPosition.x, 9);
  // Assert X velocity is zeroed (since it was inward)
  assert.equal(resolvedVelocity.x, 0);
  // Assert Z velocity is preserved (lateral slide)
  assert.equal(resolvedVelocity.z, 2);
});

test('resolveStaticCollisions embedded center exits expanded box and produces no NaN', () => {
  const currentPos = new THREE.Vector3(15, 0, 15);
  const proposedPos = new THREE.Vector3(15, 0, 15); // Deep inside the collider
  const velocity = new THREE.Vector3(0, 0, 0);
  const radius = 1;
  const collider = {
    id: "test_wall",
    min: [10, 0, 10],
    max: [20, 8, 20],
    blocksUntilRadius: 5
  };

  const { resolvedPosition, resolvedVelocity } = resolveStaticCollisions(
    currentPos,
    proposedPos,
    velocity,
    radius,
    [collider]
  );

  // Assert resolved position and velocity have no NaN
  assert.ok(!isNaN(resolvedPosition.x));
  assert.ok(!isNaN(resolvedPosition.z));
  assert.ok(!isNaN(resolvedVelocity.x));
  assert.ok(!isNaN(resolvedVelocity.z));

  // Assert resolved position is outside expanded box (X min: 9, X max: 21, Z min: 9, Z max: 21)
  const isOutside =
    resolvedPosition.x <= 9 ||
    resolvedPosition.x >= 21 ||
    resolvedPosition.z <= 9 ||
    resolvedPosition.z >= 21;
  assert.ok(isOutside);
});

test('resolveStaticCollisions moving away from wall does not get damped', () => {
  const currentPos = new THREE.Vector3(8.9, 0, 15);
  const proposedPos = new THREE.Vector3(8.9, 0, 15);
  const velocity = new THREE.Vector3(-3, 0, 0); // Points away from the wall (left/negative X)
  const radius = 1;
  const collider = {
    id: "test_wall",
    min: [10, 0, 10],
    max: [20, 8, 20],
    blocksUntilRadius: 5
  };

  const { resolvedPosition, resolvedVelocity } = resolveStaticCollisions(
    currentPos,
    proposedPos,
    velocity,
    radius,
    [collider]
  );

  // Assert velocity is preserved (since it points away from the wall, inwardSpeed >= 0)
  assert.equal(resolvedVelocity.x, -3);
});

test('resolveStaticCollisions radius threshold bypass works', () => {
  const currentPos = new THREE.Vector3(5, 0, 15);
  const proposedPos = new THREE.Vector3(15, 0, 15); // Enters collider
  const velocity = new THREE.Vector3(10, 0, 0);
  const radius = 6; // Radius (6) >= blocksUntilRadius (5)
  const collider = {
    id: "test_wall",
    min: [10, 0, 10],
    max: [20, 8, 20],
    blocksUntilRadius: 5
  };

  const { resolvedPosition, resolvedVelocity } = resolveStaticCollisions(
    currentPos,
    proposedPos,
    velocity,
    radius,
    [collider]
  );

  // Assert position and velocity remain unchanged because it's bypassed
  assert.equal(resolvedPosition.x, 15);
  assert.equal(resolvedVelocity.x, 10);
});

test('resolveStaticCollisions exact boundary case remains stable', () => {
  const currentPos = new THREE.Vector3(9, 0, 15);
  const proposedPos = new THREE.Vector3(9, 0, 15); // Exactly on expanded boundary (10 - 1 = 9)
  const velocity = new THREE.Vector3(-1, 0, 0);
  const radius = 1;
  const collider = {
    id: "test_wall",
    min: [10, 0, 10],
    max: [20, 8, 20],
    blocksUntilRadius: 5
  };

  const { resolvedPosition, resolvedVelocity } = resolveStaticCollisions(
    currentPos,
    proposedPos,
    velocity,
    radius,
    [collider]
  );

  // Assert resolved position has no NaN and velocity remains unchanged since moving away/stable
  assert.ok(!isNaN(resolvedPosition.x));
  assert.equal(resolvedVelocity.x, -1);
});

test('resolveStaticCollisions treats blocksUntilRadius: Infinity as permanent blocker', () => {
  const currentPos = new THREE.Vector3(5, 0, 15);
  const proposedPos = new THREE.Vector3(15, 0, 15); // Enters collider
  const velocity = new THREE.Vector3(10, 0, 0);
  const radius = 1000; // Extremely large player radius
  const collider = {
    id: "permanent_wall",
    min: [10, 0, 10],
    max: [20, 8, 20],
    blocksUntilRadius: Infinity
  };

  const { resolvedPosition, resolvedVelocity } = resolveStaticCollisions(
    currentPos,
    proposedPos,
    velocity,
    radius,
    [collider]
  );

  // Expanded minX is 10 - 1000 = -990.
  // Proposed X is 15. Since it's inside, it should be pushed out to expMinX (-990)
  assert.equal(resolvedPosition.x, -990);
  assert.equal(resolvedVelocity.x, 0);
});

test('stepKinematicPlayer integration clamps movement into a collider', () => {
  const state = createPlayerState();
  // Place player near E&N Train Station boundary
  // Expanded min X: -47.0 - 0.28 = -47.28
  state.position.set(-47.35, 0.95, -57.0);
  state.velocity.set(10, 0, 0); // Moving towards the wall
  const input = { x: 1, z: 0 };
  const dt = 0.016;

  stepKinematicPlayer(state, input, dt);

  // Player should be blocked at or outside the expanded min X boundary (-47.28)
  assert.ok(state.position.x <= -47.28 + 1e-5);
  // Velocity in X should be zeroed or negative due to collision resolution
  assert.ok(state.velocity.x <= 0);
});

test('stepKinematicPlayer preserves Y/terrain height behavior while resolving static collisions', () => {
  const state = createPlayerState();
  // Place player near mirrored twin duplex boundary (where terrain height is active)
  // Duplex is at X: [-121.5, -107.5], Z: [52, 68]
  // Expanded max X for player (radius = 0.28) is -107.5 + 0.28 = -107.22.
  state.position.set(-107.2, 0.95, 60.0);
  state.velocity.set(-10, 0, 0); // Moving towards the wall
  const inputLeft = { x: -1, z: 0 };
  const dt = 0.016;

  stepKinematicPlayer(state, inputLeft, dt);

  // Player should be blocked at or outside the expanded max X boundary (-107.22)
  assert.ok(state.position.x >= -107.22 - 1e-5);

  // Check that Y height matches the terrain height + radius
  const expectedY = getTerrainHeight(state.position.x, state.position.z) + state.radius;
  assert.ok(Math.abs(state.position.y - expectedY) < 1e-5);
});

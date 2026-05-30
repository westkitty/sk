import assert from 'node:assert/strict';
import test from 'node:test';
import { PHYSICS } from '../constants.js';
import { collectDynamicItem } from './collectionSystem.js';
import { createPlayerState, stepKinematicPlayer } from './kinematicPhysics.js';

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

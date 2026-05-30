import assert from 'node:assert/strict';
import test from 'node:test';
import { createRouteProgressState, updateRouteProgress } from './routeProgress.js';

const route = {
  id: 'test-route',
  markers: [
    { id: 'a', position: [0, 0, 0] },
    { id: 'b', position: [5, 0, 0] },
    { id: 'c', position: [10, 0, 0] }
  ],
  activationRadius: 1.2,
  recoveryRadius: 3
};

test('advances markers only in route order and counts a clean combo', () => {
  const state = createRouteProgressState(route);

  assert.equal(updateRouteProgress(state, route, { x: 5, z: 0 }).advanced, false);
  assert.deepEqual([...state.completedMarkerIds], []);

  assert.equal(updateRouteProgress(state, route, { x: 0.4, z: 0 }).advanced, true);
  assert.equal(updateRouteProgress(state, route, { x: 5.4, z: 0 }).advanced, true);
  assert.equal(updateRouteProgress(state, route, { x: 10.3, z: 0 }).routeCompleted, true);

  assert.deepEqual([...state.completedMarkerIds], ['a', 'b', 'c']);
  assert.equal(state.comboCount, 3);
  assert.equal(state.activeMarkerIndex, 3);
});

test('sets recovery hint when player misses the next readable marker', () => {
  const state = createRouteProgressState(route);

  updateRouteProgress(state, route, { x: 0.2, z: 0 });
  const result = updateRouteProgress(state, route, { x: 9.8, z: 0 });

  assert.equal(result.advanced, false);
  assert.equal(state.comboCount, 1);
  assert.equal(state.recoveryMarkerId, 'b');
});

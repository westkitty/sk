import assert from 'node:assert/strict';
import test from 'node:test';
import { FARMERS_MARKET_LAYOUT, getMinimumLaneWidth } from './marketLayout.js';

test('keeps all first-playable market lanes wide enough for early rolling', () => {
  assert.equal(getMinimumLaneWidth(FARMERS_MARKET_LAYOUT), 3.1);
  for (const lane of FARMERS_MARKET_LAYOUT.lanes) {
    assert.ok(lane.width >= 2.8, `${lane.id} lane is too narrow`);
  }
});

test('includes reward alcoves that do not block the main corridor', () => {
  assert.equal(FARMERS_MARKET_LAYOUT.rewardAlcoves.length, 3);
  assert.deepEqual(
    FARMERS_MARKET_LAYOUT.rewardAlcoves.map((alcove) => alcove.connectsToLaneId),
    ['north-produce-lane', 'south-flower-lane', 'folded-table-return']
  );
});

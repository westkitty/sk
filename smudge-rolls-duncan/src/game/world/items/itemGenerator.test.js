import assert from 'node:assert/strict';
import test from 'node:test';
import { generateCollectibles } from './itemGenerator.js';
import { ITEM_DEFINITIONS } from './itemCatalog.js';
import { STATIC_COLLIDERS, WORLD_BOUNDS } from '../mapLayout.js';

function isInsideStaticCollider(position, collider) {
  const [x, , z] = position;
  return x >= collider.min[0] && x <= collider.max[0] && z >= collider.min[2] && z <= collider.max[2];
}

test('downtown sidewalk props use known item types and stay out of static colliders', () => {
  const props = generateCollectibles().filter((item) => item.id.startsWith('downtown_sidewalk_prop_'));
  assert.equal(props.length, 27);

  for (const prop of props) {
    assert.ok(ITEM_DEFINITIONS[prop.type], `${prop.id} uses unknown type ${prop.type}`);
    assert.ok(Array.isArray(prop.position) && prop.position.length === 3, `${prop.id} has invalid position`);
    assert.ok(Array.isArray(prop.scale) && prop.scale.length === 3, `${prop.id} has invalid scale`);
    assert.ok(prop.radius > 0, `${prop.id} has invalid radius`);
    assert.ok(prop.position[0] >= WORLD_BOUNDS.minX && prop.position[0] <= WORLD_BOUNDS.maxX, `${prop.id} X is out of bounds`);
    assert.ok(prop.position[2] >= WORLD_BOUNDS.minZ && prop.position[2] <= WORLD_BOUNDS.maxZ, `${prop.id} Z is out of bounds`);

    const blockingCollider = STATIC_COLLIDERS.find((collider) => isInsideStaticCollider(prop.position, collider));
    assert.equal(blockingCollider, undefined, `${prop.id} spawned inside ${blockingCollider?.id}`);
  }
});

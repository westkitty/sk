import * as THREE from 'three';
import { Matrix4, Quaternion, Vector3 } from 'three';
import { PHYSICS, WIN_CONDITION } from '../constants.js';
import { applyRadiusFromVolume } from './kinematicPhysics.js';

const itemPos = new Vector3();
const itemScale = new Vector3();
const itemQuat = new Quaternion();
const itemMatrix = new Matrix4();
const ballMatrix = new Matrix4();
const invBallMatrix = new Matrix4();
const localMatrix = new Matrix4();
const oneScale = new Vector3(1, 1, 1);

export function collectNearbyItems({ player, items, spatialHash, onCollect }) {
  const queryRadius = Math.max(4, player.radius * 2.2 + 4);
  const candidates = spatialHash.query(player.position.x, player.position.z, queryRadius);
  let collectedAny = false;
  const collected = [];

  ballMatrix.compose(player.position, player.quaternion, oneScale);
  invBallMatrix.copy(ballMatrix).invert();

  for (const item of candidates) {
    if (item.collected) continue;
    if (!canCollect(player.radius, item)) continue;

    const dx = item.position[0] - player.position.x;
    const dz = item.position[2] - player.position.z;
    const distance2D = Math.hypot(dx, dz);
    const verticalReach = Math.abs(item.position[1] - player.position.y);
    const range = player.radius + item.radius + PHYSICS.COLLISION_PADDING;
    const elevatedForgiveness = Math.max(player.radius * 1.4, range + item.radius);

    if (distance2D <= range && verticalReach <= elevatedForgiveness) {
      weldItemToKatamari(player, item);
      item.collected = true;
      player.collectedCount += 1;
      player.collectedVolume += item.volumeContribution;
      player.volume += item.volumeContribution * PHYSICS.GROWTH_MULTIPLIER;
      player.lastCollectedName = item.name;
      if (item.iconic) player.collectedIconicIds.add(item.id);
      applyRadiusFromVolume(player);
      collectedAny = true;
      collected.push(item);
    }
  }

  if (collectedAny) {
    spatialHash.build(items);
    updateWinState(player);
    if (onCollect) onCollect(collected);
  }

  return collected;
}

export function collectDynamicItem(player, item) {
  if (item.collected || !canCollect(player.radius, item)) return false;
  weldItemToKatamari(player, item);
  item.collected = true;
  player.collectedCount += 1;
  player.collectedVolume += item.volumeContribution;
  player.volume += item.volumeContribution * PHYSICS.GROWTH_MULTIPLIER;
  player.lastCollectedName = item.name;
  if (item.iconic) player.collectedIconicIds.add(item.id);
  applyRadiusFromVolume(player);
  updateWinState(player);
  return true;
}

function canCollect(ballRadius, item) {
  const tierModifier = item.collectRatio ?? PHYSICS.COLLECTION_RATIO;
  return item.radius <= ballRadius * tierModifier;
}

function weldItemToKatamari(player, item) {
  itemPos.fromArray(item.position);
  itemScale.fromArray(item.scale ?? [1, 1, 1]);
  itemQuat.setFromEuler(new THREE.Euler(...(item.rotation ?? [0, 0, 0]), 'XYZ'));
  itemMatrix.compose(itemPos, itemQuat, itemScale);
  localMatrix.multiplyMatrices(invBallMatrix, itemMatrix);
  item.localMatrix = localMatrix.toArray();
}

function updateWinState(player) {
  const diameter = player.radius * 2;
  const hasIconic = WIN_CONDITION.iconicItemIds.some((id) => player.collectedIconicIds.has(id));
  if (diameter >= WIN_CONDITION.targetDiameter && player.collectedCount >= WIN_CONDITION.targetItems && hasIconic) {
    player.victory = true;
  }
}

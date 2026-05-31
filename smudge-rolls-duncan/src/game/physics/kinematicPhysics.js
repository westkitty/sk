import * as THREE from 'three';
import { PHYSICS, PLAYER } from '../constants.js';
import { getTerrainHeight, STATIC_COLLIDERS } from '../world/mapLayout.js';

const tempForward = new THREE.Vector3();
const tempAxis = new THREE.Vector3();
const tempQuat = new THREE.Quaternion();

export function createPlayerState() {
  const position = new THREE.Vector3(...PLAYER.START_POSITION);
  const heading = new THREE.Vector3(...PLAYER.START_HEADING).normalize();
  const radius = PHYSICS.START_RADIUS;
  position.y = getTerrainHeight(position.x, position.z) + radius;
  return {
    position,
    previousPosition: position.clone(),
    velocity: new THREE.Vector3(),
    heading,
    radius,
    volume: PHYSICS.START_VOLUME,
    quaternion: new THREE.Quaternion(),
    collectedCount: 0,
    collectedVolume: 0,
    collectedIconicIds: new Set(),
    zoneName: '6030 Stoneridge Road - North Cowichan',
    lastCollectedName: '',
    victory: false
  };
}

export function stepKinematicPlayer(state, input, dt) {
  const safeDt = Math.min(dt, PHYSICS.MAX_DELTA);
  state.previousPosition.copy(state.position);

  tempForward.set(input.x, 0, input.z);
  const inputStrength = Math.min(1, tempForward.length());
  if (inputStrength > 0.001) {
    tempForward.normalize();
    state.velocity.addScaledVector(tempForward, PHYSICS.ACCELERATION * safeDt);
    state.heading.lerp(tempForward, Math.min(1, PHYSICS.TURN_SMOOTHING * safeDt)).normalize();
  }

  const speed = state.velocity.length();
  const maxSpeed = PHYSICS.MAX_SPEED_BASE + Math.min(6, state.radius * PHYSICS.MAX_SPEED_RADIUS_FACTOR);
  if (speed > maxSpeed) state.velocity.setLength(maxSpeed);

  const damping = Math.max(0, 1 - PHYSICS.FRICTION * safeDt * (inputStrength > 0.001 ? 0.33 : 1));
  state.velocity.multiplyScalar(damping);

  const deltaMove = state.velocity.clone().multiplyScalar(safeDt);
  const currentPos = state.position.clone();
  const proposedPos = currentPos.clone().add(deltaMove);

  const { resolvedPosition, resolvedVelocity } = resolveStaticCollisions(
    currentPos,
    proposedPos,
    state.velocity,
    state.radius
  );

  state.position.copy(resolvedPosition);
  state.position.y = getTerrainHeight(state.position.x, state.position.z) + state.radius;
  state.velocity.copy(resolvedVelocity);

  const finalDeltaMove = new THREE.Vector3().subVectors(state.position, currentPos);
  rollBallQuaternion(state, finalDeltaMove);
}

const COLLISION_EPSILON = 1e-6;

export function resolveStaticCollisions(currentPos, proposedPos, velocity, radius, colliders = STATIC_COLLIDERS) {
  const resolvedPosition = proposedPos.clone();
  const resolvedVelocity = velocity.clone();
  const normal = new THREE.Vector3();

  for (const collider of colliders) {
    if (typeof collider.blocksUntilRadius === 'number' && radius >= collider.blocksUntilRadius) {
      continue;
    }

    const [minX, , minZ] = collider.min;
    const [maxX, , maxZ] = collider.max;

    const expMinX = minX - radius;
    const expMaxX = maxX + radius;
    const expMinZ = minZ - radius;
    const expMaxZ = maxZ + radius;

    const px = resolvedPosition.x;
    const pz = resolvedPosition.z;

    const inside =
      px >= expMinX - COLLISION_EPSILON &&
      px <= expMaxX + COLLISION_EPSILON &&
      pz >= expMinZ - COLLISION_EPSILON &&
      pz <= expMaxZ + COLLISION_EPSILON;

    if (!inside) continue;

    const overlapLeft = Math.max(0, px - expMinX);
    const overlapRight = Math.max(0, expMaxX - px);
    const overlapDown = Math.max(0, pz - expMinZ);
    const overlapUp = Math.max(0, expMaxZ - pz);

    const minOverlap = Math.min(overlapLeft, overlapRight, overlapDown, overlapUp);

    if (minOverlap === overlapLeft) {
      resolvedPosition.x = expMinX;
      normal.set(-1, 0, 0);
    } else if (minOverlap === overlapRight) {
      resolvedPosition.x = expMaxX;
      normal.set(1, 0, 0);
    } else if (minOverlap === overlapDown) {
      resolvedPosition.z = expMinZ;
      normal.set(0, 0, -1);
    } else {
      resolvedPosition.z = expMaxZ;
      normal.set(0, 0, 1);
    }

    const inwardSpeed = resolvedVelocity.dot(normal);
    if (inwardSpeed < 0) {
      resolvedVelocity.addScaledVector(normal, -inwardSpeed);
    }
  }

  return { resolvedPosition, resolvedVelocity };
}

export function rollBallQuaternion(state, deltaMove) {
  const groundDistance = Math.hypot(deltaMove.x, deltaMove.z);
  if (groundDistance < PHYSICS.ROLL_EPSILON || state.radius <= 0) return;

  const dirX = deltaMove.x / groundDistance;
  const dirZ = deltaMove.z / groundDistance;
  tempAxis.set(dirZ, 0, -dirX).normalize();
  const angle = groundDistance / state.radius;
  tempQuat.setFromAxisAngle(tempAxis, angle);
  state.quaternion.premultiply(tempQuat).normalize();
}

export function applyRadiusFromVolume(state) {
  state.radius = Math.cbrt((state.volume * 3) / (4 * Math.PI));
  state.position.y = getTerrainHeight(state.position.x, state.position.z) + state.radius;
}

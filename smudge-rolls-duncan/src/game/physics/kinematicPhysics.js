import * as THREE from 'three';
import { PHYSICS, PLAYER } from '../constants.js';
import { getTerrainHeight } from '../world/mapLayout.js';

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
  state.position.add(deltaMove);
  state.position.y = getTerrainHeight(state.position.x, state.position.z) + state.radius;

  rollBallQuaternion(state, deltaMove);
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

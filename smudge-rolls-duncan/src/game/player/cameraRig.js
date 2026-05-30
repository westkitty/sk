import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const target = new THREE.Vector3();
const desired = new THREE.Vector3();
const side = new THREE.Vector3();
const back = new THREE.Vector3();
const up = new THREE.Vector3(0, 1, 0);
const lookAt = new THREE.Vector3();

export default function CameraRig({ playerRef, enabled = true }) {
  const { camera } = useThree();

  useFrame((_, dt) => {
    if (!enabled) return;
    const player = playerRef.current;
    if (!player) return;

    back.copy(player.heading).multiplyScalar(-1);
    if (back.lengthSq() < 0.001) back.set(0, 0, 1);
    back.normalize();
    side.crossVectors(up, back).normalize().multiplyScalar(0.2 * Math.sin(performance.now() * 0.0004));

    const distance = 2.4 + player.radius * 2.5;
    const height = 1.2 + player.radius * 1.35;
    target.copy(player.position);
    lookAt.copy(target).addScaledVector(player.heading, Math.max(0.6, player.radius * 0.35));
    lookAt.y += Math.max(0.35, player.radius * 0.35);

    desired.copy(target)
      .addScaledVector(back, distance)
      .addScaledVector(up, height)
      .add(side);

    const alpha = 1 - Math.exp(-dt * 7.2);
    camera.position.lerp(desired, alpha);
    camera.lookAt(lookAt);
  });

  return null;
}

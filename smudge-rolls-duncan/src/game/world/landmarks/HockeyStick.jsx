import * as THREE from 'three';
import { COLORS } from '../../constants.js';
import { LANDMARKS } from '../mapLayout.js';

const arenaMat = new THREE.MeshStandardMaterial({ color: COLORS.arenaWall, roughness: 0.78 });
const trimMat = new THREE.MeshStandardMaterial({ color: '#8b929c', roughness: 0.72 });
const glassMat = new THREE.MeshStandardMaterial({ color: '#a8c6d5', roughness: 0.3, metalness: 0.02 });
const steelMat = new THREE.MeshStandardMaterial({ color: '#9a9da3', roughness: 0.58, metalness: 0.2 });

export default function HockeyStick() {
  const { position, size } = LANDMARKS.communityCentre;
  return (
    <group name="cowichan-community-centre-and-hockey-stick-anchor" position={position}>
      <mesh material={arenaMat} castShadow receiveShadow position={[0, size[1] / 2, 0]}>
        <boxGeometry args={size} />
      </mesh>
      <mesh material={trimMat} castShadow position={[0, size[1] + 0.2, 0]}>
        <boxGeometry args={[size[0] + 1.2, 0.4, size[2] + 1.2]} />
      </mesh>
      <mesh material={glassMat} position={[-12, 2.8, size[2] / 2 + 0.04]} castShadow>
        <boxGeometry args={[10, 2.2, 0.12]} />
      </mesh>
      <mesh material={glassMat} position={[6, 2.8, size[2] / 2 + 0.04]} castShadow>
        <boxGeometry args={[10, 2.2, 0.12]} />
      </mesh>
      <mesh material={trimMat} position={[0, 5.7, size[2] / 2 + 0.07]} castShadow>
        <boxGeometry args={[30, 1.0, 0.16]} />
      </mesh>
      {[-21, -8, 5, 18].map((x) => (
        <mesh key={x} material={steelMat} position={[x, 8.0, size[2] / 2 + 0.5]} rotation={[0, 0, 0.15]} castShadow>
          <boxGeometry args={[0.32, 2.8, 0.32]} />
        </mesh>
      ))}
    </group>
  );
}

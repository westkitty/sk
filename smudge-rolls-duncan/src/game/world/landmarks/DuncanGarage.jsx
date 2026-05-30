import * as THREE from 'three';
import { COLORS } from '../../constants.js';
import { LANDMARKS } from '../mapLayout.js';

const facadeMat = new THREE.MeshStandardMaterial({ color: COLORS.garageYellow, roughness: 0.72 });
const trimMat = new THREE.MeshStandardMaterial({ color: COLORS.garageRed, roughness: 0.62 });
const roofMat = new THREE.MeshStandardMaterial({ color: '#373338', roughness: 0.86 });
const glassMat = new THREE.MeshStandardMaterial({ color: '#95b8c7', roughness: 0.32 });
const darkMat = new THREE.MeshStandardMaterial({ color: '#4b4b4f', roughness: 0.78 });

export default function DuncanGarage() {
  const { position, size } = LANDMARKS.duncanGarage;
  return (
    <group name="duncan-garage-heritage-anchor" position={position}>
      <mesh material={facadeMat} castShadow receiveShadow position={[0, size[1] / 2, 0]}>
        <boxGeometry args={size} />
      </mesh>
      <mesh material={roofMat} castShadow receiveShadow position={[0, size[1] + 0.22, 0]}>
        <boxGeometry args={[size[0] + 0.5, 0.44, size[2] + 0.6]} />
      </mesh>
      <mesh material={trimMat} castShadow position={[0, 5.2, -size[2] / 2 - 0.08]}>
        <boxGeometry args={[size[0] + 0.2, 0.4, 0.18]} />
      </mesh>
      <mesh material={trimMat} castShadow position={[0, 2.2, -size[2] / 2 - 0.08]}>
        <boxGeometry args={[size[0] + 0.2, 0.28, 0.18]} />
      </mesh>
      {[-14, -8.5, -3, 3, 8.5, 14].map((x) => <UpperWindow key={x} x={x} />)}
      {[-13, -6, 2, 10].map((x) => <Storefront key={x} x={x} />)}
      <mesh material={darkMat} castShadow position={[18.8, 3.6, 0]}>
        <boxGeometry args={[0.3, 6.8, size[2] + 0.2]} />
      </mesh>
      <mesh material={darkMat} castShadow position={[-18.8, 3.6, 0]}>
        <boxGeometry args={[0.3, 6.8, size[2] + 0.2]} />
      </mesh>
    </group>
  );
}

function UpperWindow({ x }) {
  return (
    <group position={[x, 5.95, -9.36]}>
      <mesh material={glassMat} castShadow>
        <boxGeometry args={[2.2, 1.1, 0.16]} />
      </mesh>
      <mesh material={trimMat} position={[0, 0, 0.1]}>
        <boxGeometry args={[2.42, 0.12, 0.08]} />
      </mesh>
    </group>
  );
}

function Storefront({ x }) {
  return (
    <group position={[x, 1.4, -9.36]}>
      <mesh material={glassMat} castShadow>
        <boxGeometry args={[4.2, 2.2, 0.16]} />
      </mesh>
      <mesh material={darkMat} position={[0, 0, 0.11]}>
        <boxGeometry args={[0.16, 2.35, 0.08]} />
      </mesh>
      <mesh material={darkMat} position={[0, -1.15, 0.1]}>
        <boxGeometry args={[4.3, 0.18, 0.08]} />
      </mesh>
    </group>
  );
}

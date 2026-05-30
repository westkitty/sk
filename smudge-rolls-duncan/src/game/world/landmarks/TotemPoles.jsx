import * as THREE from 'three';
import { COLORS } from '../../constants.js';
import { TOTEM_PATH_POINTS } from '../mapLayout.js';

const cedarMats = [
  new THREE.MeshStandardMaterial({ color: COLORS.cedar, roughness: 0.9 }),
  new THREE.MeshStandardMaterial({ color: COLORS.cedarWeathered, roughness: 0.93 })
];
const blackMat = new THREE.MeshStandardMaterial({ color: COLORS.totemBlack, roughness: 0.82 });
const redMat = new THREE.MeshStandardMaterial({ color: COLORS.totemRed, roughness: 0.82 });
const turquoiseMat = new THREE.MeshStandardMaterial({ color: COLORS.totemTurquoise, roughness: 0.82 });
const whiteMat = new THREE.MeshStandardMaterial({ color: '#f3f3f3', roughness: 0.82 });
const padMat = new THREE.MeshStandardMaterial({ color: '#b9b5ab', roughness: 0.9 });

export default function TotemPoles() {
  return (
    <group name="respectful-abstract-city-of-totems-route">
      {TOTEM_PATH_POINTS.map((point, index) => (
        <AbstractTotem key={index} position={point} index={index} cluster={index % 7 === 0} />
      ))}
    </group>
  );
}

function AbstractTotem({ position, index, cluster }) {
  const height = cluster ? 7.5 + (index % 3) : 4.2 + (index % 4) * 0.45;
  const radius = cluster ? 0.38 : 0.28;
  return (
    <group position={position} rotation={[0, (index * 0.71) % Math.PI, 0]}>
      <mesh material={padMat} receiveShadow position={[0, 0.04, 0]}>
        <cylinderGeometry args={[1.15, 1.15, 0.08, 16]} />
      </mesh>
      <mesh material={cedarMats[index % cedarMats.length]} castShadow receiveShadow position={[0, height / 2, 0]}>
        <cylinderGeometry args={[radius, radius * 0.95, height, 10, 5]} />
      </mesh>
      <Band y={height * 0.25} mat={blackMat} radius={radius} />
      <Band y={height * 0.43} mat={redMat} radius={radius + 0.01} />
      <Band y={height * 0.62} mat={turquoiseMat} radius={radius + 0.012} />
      <Band y={height * 0.78} mat={blackMat} radius={radius + 0.014} />
      <mesh material={redMat} castShadow position={[0, height * 0.54, radius + 0.055]}>
        <boxGeometry args={[radius * 1.55, radius * 0.42, 0.08]} />
      </mesh>
      <mesh material={turquoiseMat} castShadow position={[0, height * 0.36, radius + 0.06]}>
        <boxGeometry args={[radius * 1.15, radius * 0.36, 0.08]} />
      </mesh>
      <mesh material={whiteMat} castShadow position={[0, height * 0.69, radius + 0.062]}>
        <boxGeometry args={[radius * 0.9, radius * 0.22, 0.08]} />
      </mesh>
      <mesh material={blackMat} castShadow position={[0, height + 0.24, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[radius * 0.8, 0.48, 4]} />
      </mesh>
      {cluster && (
        <group position={[1.35, 0, 0.5]} rotation={[0, -0.25, 0]}>
          <mesh material={padMat} receiveShadow position={[0, 0.04, 0]}>
            <cylinderGeometry args={[0.72, 0.72, 0.08, 16]} />
          </mesh>
          <mesh material={cedarMats[(index + 1) % cedarMats.length]} castShadow receiveShadow position={[0, 2.7, 0]}>
            <cylinderGeometry args={[0.22, 0.21, 5.4, 8, 3]} />
          </mesh>
          <Band y={2.2} mat={redMat} radius={0.22} />
          <Band y={3.2} mat={blackMat} radius={0.22} />
        </group>
      )}
    </group>
  );
}

function Band({ y, mat, radius }) {
  return (
    <mesh material={mat} castShadow position={[0, y, 0]}>
      <cylinderGeometry args={[radius + 0.02, radius + 0.02, 0.16, 10]} />
    </mesh>
  );
}

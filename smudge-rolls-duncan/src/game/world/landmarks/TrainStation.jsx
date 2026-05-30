import * as THREE from 'three';
import { COLORS } from '../../constants.js';
import { LANDMARKS } from '../mapLayout.js';

const wallMat = new THREE.MeshStandardMaterial({ color: COLORS.stationWall, roughness: 0.82 });
const roofMat = new THREE.MeshStandardMaterial({ color: COLORS.stationRoof, roughness: 0.88 });
const trimMat = new THREE.MeshStandardMaterial({ color: '#7f4a2c', roughness: 0.72 });
const glassMat = new THREE.MeshStandardMaterial({ color: '#a9c2cc', roughness: 0.34 });
const railMat = new THREE.MeshStandardMaterial({ color: '#4a4d50', roughness: 0.48, metalness: 0.35 });
const sleeperMat = new THREE.MeshStandardMaterial({ color: '#4d3928', roughness: 0.85 });
const ballastMat = new THREE.MeshStandardMaterial({ color: COLORS.ballast, roughness: 0.96 });
const platformMat = new THREE.MeshStandardMaterial({ color: '#b8b5ac', roughness: 0.9 });
const parkMat = new THREE.MeshStandardMaterial({ color: '#4f7c3a', roughness: 0.95 });

export default function TrainStation() {
  const { position, size } = LANDMARKS.trainStation;
  return (
    <group name="e-and-n-duncan-train-station" position={position}>
      <mesh material={parkMat} receiveShadow position={[0, 0.01, 22]}>
        <boxGeometry args={[52, 0.03, 28]} />
      </mesh>
      <mesh material={platformMat} receiveShadow position={[0, 0.05, -12.8]}>
        <boxGeometry args={[39, 0.12, 3.8]} />
      </mesh>
      <StationBuilding size={size} />
      <RailwayTrack />
      <Cenotaph />
    </group>
  );
}

function StationBuilding({ size }) {
  const [length, , depth] = size;
  return (
    <group>
      <mesh material={wallMat} castShadow receiveShadow position={[0, 1.65, 0]}>
        <boxGeometry args={[length, 3.3, depth]} />
      </mesh>
      <mesh material={wallMat} castShadow receiveShadow position={[0, 4.15, 0]}>
        <boxGeometry args={[12, 3.0, depth * 0.82]} />
      </mesh>
      <mesh material={roofMat} castShadow receiveShadow position={[0, 3.55, 0]} rotation={[0, Math.PI / 4, 0]} scale={[length * 0.58, 1.2, depth * 0.42]}>
        <coneGeometry args={[1, 1, 4]} />
      </mesh>
      <mesh material={roofMat} castShadow receiveShadow position={[0, 6.05, 0]} rotation={[0, Math.PI / 4, 0]} scale={[8.1, 1.1, 7.1]}>
        <coneGeometry args={[1, 1, 4]} />
      </mesh>
      <mesh material={trimMat} castShadow position={[0, 2.95, -depth / 2 - 0.05]}>
        <boxGeometry args={[length + 2.8, 0.22, 0.2]} />
      </mesh>
      {[-14, -9, -4, 4, 9, 14].map((x) => <StationWindow key={x} x={x} z={-depth / 2 - 0.08} />)}
      {[-14, -9, -4, 4, 9, 14].map((x) => <StationWindow key={`park-${x}`} x={x} z={depth / 2 + 0.08} />)}
      {[-5, 0, 5].map((x) => <StationWindow key={`upper-${x}`} x={x} z={-depth / 2 - 0.1} y={4.6} small />)}
      <mesh material={trimMat} position={[-1.8, 1.05, -depth / 2 - 0.1]} castShadow>
        <boxGeometry args={[1.25, 2.0, 0.16]} />
      </mesh>
      <mesh material={trimMat} position={[1.8, 1.05, -depth / 2 - 0.1]} castShadow>
        <boxGeometry args={[1.25, 2.0, 0.16]} />
      </mesh>
    </group>
  );
}

function StationWindow({ x, z, y = 1.8, small = false }) {
  return (
    <group position={[x, y, z]}>
      <mesh material={glassMat} castShadow>
        <boxGeometry args={[small ? 1.2 : 1.6, small ? 0.72 : 0.92, 0.14]} />
      </mesh>
      <mesh material={trimMat} position={[0, 0, 0.08]}>
        <boxGeometry args={[0.08, small ? 0.84 : 1.02, 0.06]} />
      </mesh>
      <mesh material={trimMat} position={[0, 0, 0.09]}>
        <boxGeometry args={[small ? 1.3 : 1.72, 0.07, 0.06]} />
      </mesh>
    </group>
  );
}

function RailwayTrack() {
  const sleepers = [];
  for (let z = -48; z <= 48; z += 2.2) sleepers.push(z);
  return (
    <group position={[24, 0, -12]} rotation={[0, 0, 0]}>
      <mesh material={ballastMat} receiveShadow position={[0, 0.03, 0]}>
        <boxGeometry args={[7, 0.12, 108]} />
      </mesh>
      <mesh material={railMat} castShadow position={[-0.72, 0.18, 0]}>
        <boxGeometry args={[0.12, 0.15, 106]} />
      </mesh>
      <mesh material={railMat} castShadow position={[0.72, 0.18, 0]}>
        <boxGeometry args={[0.12, 0.15, 106]} />
      </mesh>
      {sleepers.map((z) => (
        <mesh key={z} material={sleeperMat} castShadow receiveShadow position={[0, 0.1, z]}>
          <boxGeometry args={[2.2, 0.15, 0.28]} />
        </mesh>
      ))}
    </group>
  );
}

function Cenotaph() {
  const stoneMat = new THREE.MeshStandardMaterial({ color: '#aaa69d', roughness: 0.82 });
  return (
    <group position={[-16, 0, 24]}>
      <mesh material={stoneMat} castShadow receiveShadow position={[0, 0.18, 0]}>
        <boxGeometry args={[2.1, 0.35, 2.1]} />
      </mesh>
      <mesh material={stoneMat} castShadow receiveShadow position={[0, 1.05, 0]}>
        <boxGeometry args={[0.72, 1.7, 0.58]} />
      </mesh>
    </group>
  );
}

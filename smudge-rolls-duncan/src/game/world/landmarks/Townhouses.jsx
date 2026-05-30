import * as THREE from 'three';
import { COLORS } from '../../constants.js';
import SmudgesHouse from './SmudgesHouse.jsx';

const wallMat = new THREE.MeshStandardMaterial({ color: '#cdbfae', roughness: 0.82 });
const trimMat = new THREE.MeshStandardMaterial({ color: '#6a6a61', roughness: 0.8 });
const roofMat = new THREE.MeshStandardMaterial({ color: '#4a3a32', roughness: 0.86 });
const lawnMat = new THREE.MeshStandardMaterial({ color: '#6b9a4a', roughness: 0.95 });
const driveMat = new THREE.MeshStandardMaterial({ color: '#3a3a3d', roughness: 0.9 });
const doorMat = new THREE.MeshStandardMaterial({ color: '#39553a', roughness: 0.78 });

export default function Townhouses() {
  const rows = [
    { z: 76, rotation: Math.PI, count: 8 },
    { z: 43, rotation: 0, count: 8 },
    { z: 8, rotation: Math.PI, count: 6 }
  ];
  return (
    <group name="stoneridge-townhouse-starting-zone">
      <mesh position={[-105, 0.005, 58]} material={lawnMat} receiveShadow>
        <boxGeometry args={[88, 0.03, 64]} />
      </mesh>
      {rows.map((row, rowIndex) => (
        <group key={rowIndex} position={[-137, 0, row.z]}>
          {Array.from({ length: row.count }).map((_, i) => {
            // Omit indices 2, 3, and 4 in rows z = 76 and z = 43 to clear space for Smudge's duplex
            if ((row.z === 76 || row.z === 43) && (i === 2 || i === 3 || i === 4)) {
              return null;
            }
            return (
              <TownhouseUnit key={i} position={[i * 9.2, 0, 0]} rotation={[0, row.rotation, 0]} variation={(i + rowIndex) % 4} />
            );
          })}
        </group>
      ))}
      <group position={[-98.5, 0, 60]}>
        <SmudgesHouse />
      </group>
    </group>
  );
}


function TownhouseUnit({ position, rotation, variation }) {
  const doorX = variation % 2 === 0 ? -1.6 : 1.6;
  return (
    <group position={position} rotation={rotation}>
      <mesh material={wallMat} castShadow receiveShadow position={[0, 1.45, 0]}>
        <boxGeometry args={[7.6, 2.9, 6.6]} />
      </mesh>
      <mesh material={roofMat} castShadow receiveShadow position={[0, 3.2, 0]} rotation={[0, Math.PI / 4, 0]} scale={[4.3, 0.72, 3.8]}>
        <coneGeometry args={[1, 1, 4]} />
      </mesh>
      <mesh material={driveMat} receiveShadow position={[0, 0.03, -6.9]}>
        <boxGeometry args={[6.8, 0.03, 7.2]} />
      </mesh>
      <mesh material={doorMat} castShadow position={[doorX, 1.0, -3.33]}>
        <boxGeometry args={[1.0, 1.75, 0.12]} />
      </mesh>
      <Window x={-2.2} y={1.7} />
      <Window x={0.0} y={2.0} />
      <Window x={2.2} y={1.7} />
      <mesh material={trimMat} position={[0, 0.16, -3.42]} castShadow>
        <boxGeometry args={[7.8, 0.22, 0.16]} />
      </mesh>
    </group>
  );
}

function Window({ x, y }) {
  return (
    <group position={[x, y, -3.36]}>
      <mesh material={new THREE.MeshStandardMaterial({ color: '#9ec2d0', roughness: 0.35 })}>
        <boxGeometry args={[1.05, 0.8, 0.1]} />
      </mesh>
      <mesh material={new THREE.MeshStandardMaterial({ color: COLORS.cream, roughness: 0.7 })} position={[0, 0, 0.06]}>
        <boxGeometry args={[1.14, 0.08, 0.06]} />
      </mesh>
    </group>
  );
}

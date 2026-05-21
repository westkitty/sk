import React from 'react';
import * as THREE from 'three';
import { COLORS } from '../../constants.js';
import { LANDMARKS } from '../mapLayout.js';

const wallMat = new THREE.MeshStandardMaterial({ color: COLORS.arenaWall, roughness: 0.65 });
const domeMat = new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.5 }); // Slate dome
const roofMat = new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.8 });
const trimMat = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.6 });
const glassMat = new THREE.MeshStandardMaterial({ color: '#9ec2d0', roughness: 0.3, transparent: true, opacity: 0.6 });
const signMat = new THREE.MeshStandardMaterial({ color: '#78350f', roughness: 0.9 }); // Cedar sign post
const signFaceMat = new THREE.MeshStandardMaterial({ color: '#fef08a', roughness: 0.4 }); // Yellow sign board

export default function CommunityCentre() {
  const { position } = LANDMARKS.communityCentre;

  return (
    <group name="cowichan-community-centre-landmark" position={position}>
      {/* 1. Main Cylindrical Hockey Rink / Arena (Scaled to fit the landscape) */}
      <mesh position={[0, 4.5, 0]} castShadow receiveShadow material={wallMat}>
        <cylinderGeometry args={[20, 22, 9, 24]} />
      </mesh>
      
      {/* 2. Rink Arena Cap Dome */}
      <mesh position={[0, 9, 0]} castShadow material={domeMat}>
        <sphereGeometry args={[21, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.22]} />
      </mesh>

      {/* 3. Rectangular Entrance / Front Lobby Wing */}
      {/* Placed at X: -16 (facing westwards towards the plaza/parking loop) */}
      <group position={[-14, 0, 4]}>
        <mesh position={[0, 2.5, 0]} castShadow receiveShadow material={wallMat}>
          <boxGeometry args={[14, 5, 20]} />
        </mesh>
        
        {/* Lobby Flat Roof overhang */}
        <mesh position={[0, 5.15, 0]} castShadow material={roofMat}>
          <boxGeometry args={[14.8, 0.3, 20.8]} />
        </mesh>

        {/* Decorative glass entryway facade */}
        <mesh position={[-7.1, 2.5, 0]} castShadow material={glassMat}>
          <boxGeometry args={[0.2, 3.8, 14]} />
        </mesh>
        
        {/* Entrance doors frame */}
        <mesh position={[-7.2, 1.8, 0]} castShadow material={trimMat}>
          <boxGeometry args={[0.1, 3.2, 4]} />
        </mesh>
      </group>

      {/* 4. Side Office & Recreation Hall Wing */}
      {/* Placed at X: 14 (facing eastwards) */}
      <group position={[14, 0, -4]}>
        <mesh position={[0, 2, 0]} castShadow receiveShadow material={wallMat}>
          <boxGeometry args={[12, 4, 18]} />
        </mesh>
        <mesh position={[0, 4.1, 0]} castShadow material={roofMat}>
          <boxGeometry args={[12.6, 0.2, 18.6]} />
        </mesh>
        {/* Small ribbon windows */}
        {[-6.1, 6.1].map((x) => (
          <mesh key={x} position={[x, 2.5, 0]} castShadow material={glassMat}>
            <boxGeometry args={[0.15, 1.0, 12]} />
          </mesh>
        ))}
      </group>

      {/* 5. Cowichan Community Centre Welcome Plaza Sign */}
      <group position={[-25, 0, 16]} rotation={[0, 0.45, 0]}>
        {/* Sign support posts */}
        <mesh position={[-1.2, 1.2, 0]} castShadow material={signMat}>
          <cylinderGeometry args={[0.14, 0.14, 2.4, 8]} />
        </mesh>
        <mesh position={[1.2, 1.2, 0]} castShadow material={signMat}>
          <cylinderGeometry args={[0.14, 0.14, 2.4, 8]} />
        </mesh>
        {/* Sign board face */}
        <mesh position={[0, 1.8, 0.08]} castShadow material={signFaceMat}>
          <boxGeometry args={[3.2, 1.0, 0.14]} />
        </mesh>
        {/* Board wooden frame */}
        <mesh position={[0, 1.8, 0]} castShadow material={signMat}>
          <boxGeometry args={[3.4, 1.2, 0.1]} />
        </mesh>
      </group>
    </group>
  );
}

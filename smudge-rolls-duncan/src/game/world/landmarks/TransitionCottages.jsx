import React from 'react';
import * as THREE from 'three';
import { COLORS } from '../../constants.js';

const roofMat = new THREE.MeshStandardMaterial({ color: '#374151', roughness: 0.9 }); // Dark shingle
const porchWoodMat = new THREE.MeshStandardMaterial({ color: COLORS.cedar, roughness: 0.86 });
const whiteTrimMat = new THREE.MeshStandardMaterial({ color: '#f3f4f6', roughness: 0.7 });
const glassMat = new THREE.MeshStandardMaterial({ color: '#9ec2d0', roughness: 0.3 });
const drivewayMat = new THREE.MeshStandardMaterial({ color: '#4b5563', roughness: 0.95 }); // Asphalt/gravel driveway
const mailboxMat = new THREE.MeshStandardMaterial({ color: '#a52422', roughness: 0.6 }); // Red mailbox
const postMat = new THREE.MeshStandardMaterial({ color: COLORS.cedarWeathered, roughness: 0.9 });

// Array of scattered residential cottages in the transition zone
const cottageSpots = [
  { x: -75, z: 26, rot: 0.15, color: '#4d695b', type: 'cottage' }, // Sage Green
  { x: -52, z: 32, rot: -0.22, color: '#40576b', type: 'cottage' }, // Slate Blue
  { x: -44, z: -10, rot: Math.PI + 0.1, color: '#a3623c', type: 'cottage' }, // Warm Cedar
  { x: -78, z: -8, rot: -0.05, color: '#e3d7c6', type: 'cottage' } // Vintage Cream
];

export default function TransitionCottages() {
  return (
    <group name="transition-suburban-cottages">
      {cottageSpots.map((spot, i) => (
        <CraftsmanCottage
          key={i}
          position={[spot.x, 0, spot.z]}
          rotation={[0, spot.rot, 0]}
          color={spot.color}
          index={i}
        />
      ))}
      <EnvironmentProps />
    </group>
  );
}

function CraftsmanCottage({ position, rotation, color, index }) {
  const bodyMat = new THREE.MeshStandardMaterial({ color, roughness: 0.8 });

  return (
    <group position={position} rotation={rotation}>
      {/* 1. Gravel/Asphalt Driveway Pad */}
      <mesh position={[4.2, 0.015, 1.8]} receiveShadow material={drivewayMat}>
        <boxGeometry args={[4.4, 0.03, 9.4]} />
      </mesh>

      {/* 2. Main House block */}
      <mesh position={[0, 1.65, 0]} castShadow receiveShadow material={bodyMat}>
        <boxGeometry args={[7.4, 3.3, 6.2]} />
      </mesh>

      {/* 3. High-pitched Gabled Shingle Roof */}
      <group position={[0, 3.3, 0]}>
        {/* Slanted gables */}
        <mesh position={[-2.1, 0.72, 0]} rotation={[0, 0, -0.32]} castShadow material={roofMat}>
          <boxGeometry args={[4.6, 0.16, 6.6]} />
        </mesh>
        <mesh position={[2.1, 0.72, 0]} rotation={[0, 0, 0.32]} castShadow material={roofMat}>
          <boxGeometry args={[4.6, 0.16, 6.6]} />
        </mesh>
        {/* Triangular wood fills on ends */}
        <mesh position={[0, 0.36, -3.05]} material={whiteTrimMat}>
          <boxGeometry args={[6.8, 0.72, 0.08]} />
        </mesh>
        <mesh position={[0, 0.36, 3.05]} material={whiteTrimMat}>
          <boxGeometry args={[6.8, 0.72, 0.08]} />
        </mesh>
      </group>

      {/* 4. Detached Side Garage */}
      <group position={[4.2, 0, -1.8]}>
        <mesh position={[0, 1.3, 0]} castShadow receiveShadow material={bodyMat}>
          <boxGeometry args={[4.2, 2.6, 4.8]} />
        </mesh>
        <mesh position={[0, 2.68, 0]} rotation={[0.08, 0, 0]} castShadow material={roofMat}>
          <boxGeometry args={[4.4, 0.15, 5.2]} />
        </mesh>
        {/* White garage roll-up door */}
        <mesh position={[0, 1.05, 2.36]} castShadow material={whiteTrimMat}>
          <boxGeometry args={[3.2, 2.1, 0.08]} />
        </mesh>
      </group>

      {/* 5. Cozy front porch entryway deck */}
      <group position={[-1.2, 0, 3.5]}>
        <mesh position={[0, 0.12, 0]} castShadow receiveShadow material={porchWoodMat}>
          <boxGeometry args={[3.2, 0.24, 1.4]} />
        </mesh>
        <mesh position={[-1.4, 1.1, 0.5]} castShadow material={whiteTrimMat}>
          {/* Left post */}
          <boxGeometry args={[0.1, 1.7, 0.1]} />
        </mesh>
        <mesh position={[1.4, 1.1, 0.5]} castShadow material={whiteTrimMat}>
          {/* Right post */}
          <boxGeometry args={[0.1, 1.7, 0.1]} />
        </mesh>
        <mesh position={[0, 1.96, 0.3]} rotation={[0.14, 0, 0]} castShadow material={roofMat}>
          {/* Porch overhang */}
          <boxGeometry args={[3.5, 0.12, 1.6]} />
        </mesh>
      </group>

      {/* 6. Front Door */}
      <mesh position={[-1.2, 1.4, 3.06]} castShadow material={porchWoodMat}>
        <boxGeometry args={[1.0, 2.1, 0.08]} />
      </mesh>

      {/* 7. Double-hung Windows */}
      <mesh position={[1.8, 1.6, 3.06]} castShadow material={glassMat}>
        <boxGeometry args={[1.5, 1.4, 0.08]} />
      </mesh>
      <mesh position={[1.8, 1.6, 3.09]} castShadow material={whiteTrimMat}>
        {/* Frame divider */}
        <boxGeometry args={[1.6, 0.08, 0.04]} />
      </mesh>
    </group>
  );
}

function EnvironmentProps() {
  // Add some street props along Skinner Road like mailboxes, wood piles, and split-rail cedar fencing
  return (
    <group name="suburban-scenery-props">
      {/* 1. Roadside Mailbox on posts */}
      {[-72, -58, -38].map((x, idx) => (
        <group key={idx} position={[x, 0, 21]} rotation={[0, 0.05 * idx, 0]}>
          {/* Wooden post */}
          <mesh position={[0, 0.6, 0]} castShadow material={postMat}>
            <cylinderGeometry args={[0.06, 0.06, 1.2, 6]} />
          </mesh>
          {/* Red mailbox body */}
          <mesh position={[0, 1.25, 0.14]} rotation={[0, 0, 0]} castShadow material={mailboxMat}>
            <boxGeometry args={[0.22, 0.24, 0.48]} />
          </mesh>
          {/* Flag detail */}
          <mesh position={[0.12, 1.34, 0.08]} rotation={[0.2, 0, 0]} castShadow material={new THREE.MeshStandardMaterial({ color: '#ff0000' })}>
            <boxGeometry args={[0.02, 0.18, 0.04]} />
          </mesh>
        </group>
      ))}

      {/* 2. Low-poly split-rail cedar fences */}
      {[-82, -64, -46].map((x, idx) => (
        <group key={idx} position={[x, 0, 16]} rotation={[0.02, 0, 0]}>
          {/* Post left */}
          <mesh position={[-2.4, 0.5, 0]} castShadow material={postMat}>
            <boxGeometry args={[0.14, 1.0, 0.14]} />
          </mesh>
          {/* Post right */}
          <mesh position={[2.4, 0.5, 0]} castShadow material={postMat}>
            <boxGeometry args={[0.14, 1.0, 0.14]} />
          </mesh>
          {/* Cedar logs */}
          <mesh position={[0, 0.35, 0]} castShadow material={postMat}>
            <boxGeometry args={[4.9, 0.1, 0.1]} />
          </mesh>
          <mesh position={[0, 0.72, 0]} rotation={[0.04, 0, 0]} castShadow material={postMat}>
            <boxGeometry args={[4.9, 0.1, 0.1]} />
          </mesh>
        </group>
      ))}

      {/* 3. Cozy Woodpile for wood stove fireplaces */}
      <group position={[-68, 0, 36]} rotation={[0, -0.4, 0]}>
        {/* Underlay pad */}
        <mesh position={[0, 0.02, 0]} receiveShadow material={drivewayMat}>
          <boxGeometry args={[2.5, 0.04, 1.8]} />
        </mesh>
        {/* Layered logs */}
        {Array.from({ length: 12 }).map((_, i) => {
          const row = Math.floor(i / 4);
          const col = i % 4;
          const x = -0.75 + col * 0.5 + (row % 2) * 0.15;
          const y = 0.14 + row * 0.28;
          return (
            <mesh key={i} position={[x, y, 0]} rotation={[0, 0, Math.PI / 2]} castShadow material={postMat}>
              <cylinderGeometry args={[0.14, 0.14, 1.4, 5]} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

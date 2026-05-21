import React from 'react';
import * as THREE from 'three';
import { COLORS } from '../../constants.js';

const glassMat = new THREE.MeshStandardMaterial({ color: '#9ec2d0', roughness: 0.28 });
const darkTrimMat = new THREE.MeshStandardMaterial({ color: '#2b2b2e', roughness: 0.7 });
const doorMat = new THREE.MeshStandardMaterial({ color: '#553e2e', roughness: 0.8 });
const concreteMat = new THREE.MeshStandardMaterial({ color: '#a8a59e', roughness: 0.9 });
const woodPalletMat = new THREE.MeshStandardMaterial({ color: '#bca280', roughness: 0.95 });
const dumpsterMat = new THREE.MeshStandardMaterial({ color: '#235234', roughness: 0.8 }); // Green dumpster

// Define retail shops to place
const shops = [
  // 1. Station Street North Row (Z: -63, facing South, Z-axis: 0)
  { x: -35, z: -63, rot: 0, color: '#991b1b', name: 'Duncan Books', awning: '#2563eb' }, // Brick red
  { x: -24, z: -63, rot: 0, color: '#e7ddca', name: 'Station Cafe', awning: '#16a34a' }, // Cream
  { x: -13, z: -63, rot: 0, color: '#115e59', name: 'Valley Toys', awning: '#dc2626' }, // Teal
  { x: 34, z: -63, rot: 0, color: '#7c2d12', name: 'Heritage Antiques', awning: '#d97706' }, // Brown
  { x: 45, z: -63, rot: 0, color: '#0f766e', name: 'Duncan Bakery', awning: '#ef4444' }, // Teal
  { x: 56, z: -63, rot: 0, color: '#e3d7c6', name: 'Valley Outfitters', awning: '#2563eb' }, // Cream

  // 2. Station Street South Row (Z: -45, facing North, Z-axis: Math.PI)
  { x: -35, z: -45, rot: Math.PI, color: '#166534', name: 'City Hall Annex', awning: '#7c2d12' }, // Green
  { x: -24, z: -45, rot: Math.PI, color: '#7c2d12', name: 'Forestry Office', awning: '#1e40af' }, // Brown
  { x: 34, z: -45, rot: Math.PI, color: '#1e3a8a', name: 'Island Jewellers', awning: '#10b981' }, // Blue
  { x: 45, z: -45, rot: Math.PI, color: '#991b1b', name: 'Cowichan Crafts', awning: '#d97706' }, // Red

  // 3. Canada Avenue East Row (X: -14, facing West, Z-axis: -Math.PI / 2)
  { x: -14, z: -76, rot: -Math.PI / 2, color: '#e3d7c6', name: 'E&N Telegraph Office', awning: '#991b1b' },
  { x: -14, z: -87, rot: -Math.PI / 2, color: '#1e3a8a', name: 'Duncan Barber', awning: '#ef4444' },
  { x: -14, z: -98, rot: -Math.PI / 2, color: '#166534', name: 'Stitch & Sew', awning: '#16a34a' }
];

export default function DowntownBuildings() {
  return (
    <group name="downtown-retail- facades">
      {/* 1. Generate Boutiques */}
      {shops.map((shop, i) => (
        <BoutiqueShop
          key={i}
          position={[shop.x, 0, shop.z]}
          rotation={[0, shop.rot, 0]}
          color={shop.color}
          name={shop.name}
          awningColor={shop.awning}
          index={i}
        />
      ))}

      {/* 2. Alleyway Scatter (Dumpsters, Pallets, and Obstacles) */}
      <AlleywayScatter />
    </group>
  );
}

function BoutiqueShop({ position, rotation, color, name, awningColor, index }) {
  const shopMat = new THREE.MeshStandardMaterial({ color, roughness: 0.8 });
  const awningMat = new THREE.MeshStandardMaterial({ color: awningColor, roughness: 0.76 });
  const signMat = new THREE.MeshStandardMaterial({ color: '#fbfbfb', roughness: 0.4 });

  // Variations in heights
  const height = 5.8 + (index % 3) * 0.45;
  const width = 9.4;
  const depth = 8.8;

  return (
    <group position={position} rotation={rotation}>
      {/* Main Building Frame */}
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow material={shopMat}>
        <boxGeometry args={[width, height, depth]} />
      </mesh>

      {/* Second Floor Cornice trim */}
      <mesh position={[0, height + 0.16, 0]} castShadow material={darkTrimMat}>
        <boxGeometry args={[width + 0.3, 0.32, depth + 0.3]} />
      </mesh>

      {/* Roof Deck */}
      <mesh position={[0, height + 0.05, 0]} receiveShadow material={darkTrimMat}>
        <boxGeometry args={[width - 0.2, 0.1, depth - 0.2]} />
      </mesh>

      {/* Roof Brick Chimney */}
      {index % 2 === 0 && (
        <mesh position={[-width * 0.3, height + 1.1, -depth * 0.25]} castShadow material={new THREE.MeshStandardMaterial({ color: '#7f1d1d', roughness: 0.9 })}>
          <boxGeometry args={[0.85, 2.2, 0.85]} />
        </mesh>
      )}

      {/* Awning (Tilted cover plate) */}
      <group position={[0, 2.8, -depth / 2 - 0.35]} rotation={[0.3, 0, 0]}>
        <mesh castShadow material={awningMat}>
          <boxGeometry args={[width * 0.92, 0.14, 1.8]} />
        </mesh>
      </group>

      {/* Shop Front Door */}
      <mesh position={[2.2, 1.25, -depth / 2 - 0.05]} castShadow material={doorMat}>
        <boxGeometry args={[1.5, 2.5, 0.1]} />
      </mesh>
      {/* Door glass pane */}
      <mesh position={[2.2, 1.75, -depth / 2 - 0.09]} material={glassMat}>
        <boxGeometry args={[0.9, 1.1, 0.08]} />
      </mesh>

      {/* Massive Storefront Glass Window */}
      <mesh position={[-1.8, 1.45, -depth / 2 - 0.05]} castShadow material={glassMat}>
        <boxGeometry args={[3.8, 2.1, 0.1]} />
      </mesh>
      <mesh position={[-1.8, 1.45, -depth / 2 - 0.08]} castShadow material={darkTrimMat}>
        {/* Window grid dividers */}
        <boxGeometry args={[3.9, 0.08, 0.06]} />
      </mesh>

      {/* Upper Floor Windows */}
      {height > 6.0 && (
        <group position={[0, 4.6, -depth / 2 - 0.05]}>
          <mesh position={[-2.2, 0, 0]} castShadow material={glassMat}>
            <boxGeometry args={[1.6, 1.2, 0.1]} />
          </mesh>
          <mesh position={[2.2, 0, 0]} castShadow material={glassMat}>
            <boxGeometry args={[1.6, 1.2, 0.1]} />
          </mesh>
        </group>
      )}

      {/* Retail Store Name Signboard */}
      <mesh position={[0, 3.8, -depth / 2 - 0.1]} castShadow material={signMat}>
        <boxGeometry args={[width * 0.72, 0.72, 0.15]} />
      </mesh>
      {/* Sign border frame */}
      <mesh position={[0, 3.8, -depth / 2 - 0.04]} castShadow material={darkTrimMat}>
        <boxGeometry args={[width * 0.74, 0.8, 0.08]} />
      </mesh>
    </group>
  );
}

function AlleywayScatter() {
  // Let's place dumpster bins and pallets behind the Station Street shops
  // Station North shops have Z: -63, alleys are around Z: -72
  // Station South shops have Z: -45, alleys are around Z: -36
  return (
    <group name="alleyway-props">
      {/* Alley 1: North Block back-alley */}
      <group position={[-29, 0.8, -72]}>
        {/* Large green dumpster */}
        <mesh castShadow receiveShadow material={dumpsterMat}>
          <boxGeometry args={[2.5, 1.6, 1.35]} />
        </mesh>
        {/* Dumpster black lids */}
        <mesh position={[0, 0.82, 0]} rotation={[0.08, 0, 0]} castShadow material={darkTrimMat}>
          <boxGeometry args={[2.6, 0.1, 1.45]} />
        </mesh>
      </group>
      <group position={[-29, 0.1, -74]}>
        {/* Stacked wooden pallet */}
        <mesh castShadow receiveShadow material={woodPalletMat}>
          <boxGeometry args={[1.6, 0.18, 1.6]} />
        </mesh>
      </group>

      {/* Alley 2: South Block back-alley */}
      <group position={[39, 0.8, -36]}>
        <mesh castShadow receiveShadow material={dumpsterMat}>
          <boxGeometry args={[2.5, 1.6, 1.35]} />
        </mesh>
        <mesh position={[0, 0.82, 0]} rotation={[0.08, 0, 0]} castShadow material={darkTrimMat}>
          <boxGeometry args={[2.6, 0.1, 1.45]} />
        </mesh>
      </group>
      <group position={[42, 0.1, -36]}>
        {/* Stack of tires */}
        {Array.from({ length: 3 }).map((_, i) => (
          <mesh key={i} position={[0, 0.14 + i * 0.22, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow material={darkTrimMat}>
            <cylinderGeometry args={[0.42, 0.42, 0.22, 10]} />
          </mesh>
        ))}
      </group>

      {/* Alley 3: Canada Avenue back-alley (X: -6) */}
      <group position={[-6, 0.1, -82]}>
        <mesh castShadow receiveShadow material={woodPalletMat}>
          <boxGeometry args={[1.6, 0.18, 1.6]} />
        </mesh>
      </group>
      <group position={[-6, 0.1, -92]}>
        {/* Cardboard boxes pile */}
        <mesh position={[0, 0.25, 0]} castShadow material={woodPalletMat}>
          <boxGeometry args={[0.6, 0.5, 0.6]} />
        </mesh>
        <mesh position={[0.4, 0.2, 0.3]} rotation={[0, 0.5, 0]} castShadow material={woodPalletMat}>
          <boxGeometry args={[0.5, 0.4, 0.5]} />
        </mesh>
      </group>
    </group>
  );
}

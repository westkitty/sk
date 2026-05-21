import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

// 1. Marshmallow Mesh (White cylinder)
export function Marshmallow({ scale = 1, ...props }) {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      // Gentle spin
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.5;
    }
  });

  return (
    <group ref={meshRef} {...props}>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.15 * scale, 0.15 * scale, 0.25 * scale, 16]} />
        <meshStandardMaterial color="#fffff0" roughness={0.6} metalness={0.0} />
      </mesh>
    </group>
  );
}

// 2. Graham Cracker Mesh (Tan box with dotted indentations)
export function GrahamCracker({ scale = 1, ...props }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.4;
    }
  });

  return (
    <group ref={meshRef} {...props}>
      {/* Main Cracker Body */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.5 * scale, 0.05 * scale, 0.5 * scale]} />
        <meshStandardMaterial color="#debe90" roughness={0.8} metalness={0.1} />
      </mesh>
      {/* Perforation line */}
      <mesh position={[0, 0.026 * scale, 0]}>
        <boxGeometry args={[0.02 * scale, 0.005 * scale, 0.48 * scale]} />
        <meshStandardMaterial color="#c29d68" roughness={0.9} />
      </mesh>
    </group>
  );
}

// 3. Chocolate Block Mesh (Dark brown segmented box)
export function ChocolateBlock({ scale = 1, ...props }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <group ref={meshRef} {...props}>
      {/* Base Chocolate Slab */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.6 * scale, 0.08 * scale, 0.4 * scale]} />
        <meshStandardMaterial color="#3d2314" roughness={0.5} metalness={0.2} />
      </mesh>
      {/* Chocolate segments */}
      <mesh position={[-0.15 * scale, 0.05 * scale, -0.09 * scale]}>
        <boxGeometry args={[0.2 * scale, 0.04 * scale, 0.14 * scale]} />
        <meshStandardMaterial color="#4a2e1d" roughness={0.4} />
      </mesh>
      <mesh position={[0.15 * scale, 0.05 * scale, -0.09 * scale]}>
        <boxGeometry args={[0.2 * scale, 0.04 * scale, 0.14 * scale]} />
        <meshStandardMaterial color="#4a2e1d" roughness={0.4} />
      </mesh>
      <mesh position={[-0.15 * scale, 0.05 * scale, 0.09 * scale]}>
        <boxGeometry args={[0.2 * scale, 0.04 * scale, 0.14 * scale]} />
        <meshStandardMaterial color="#4a2e1d" roughness={0.4} />
      </mesh>
      <mesh position={[0.15 * scale, 0.05 * scale, 0.09 * scale]}>
        <boxGeometry args={[0.2 * scale, 0.04 * scale, 0.14 * scale]} />
        <meshStandardMaterial color="#4a2e1d" roughness={0.4} />
      </mesh>
    </group>
  );
}

// 4. Cat Slipper Mesh (Oblong shape with cute ears)
export function CatSlipper({ scale = 1, ...props }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.6;
    }
  });

  return (
    <group ref={meshRef} {...props}>
      {/* Slipper Sole */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.35 * scale, 0.05 * scale, 0.7 * scale]} />
        <meshStandardMaterial color="#ff9999" roughness={0.8} />
      </mesh>
      {/* Slipper Cover */}
      <mesh position={[0, 0.12 * scale, 0.15 * scale]} castShadow>
        <boxGeometry args={[0.33 * scale, 0.2 * scale, 0.35 * scale]} />
        <meshStandardMaterial color="#ffb3b3" roughness={0.8} />
      </mesh>
      {/* Left Ear */}
      <mesh position={[-0.1 * scale, 0.22 * scale, 0.25 * scale]} rotation={[0.2, 0, 0.2]}>
        <boxGeometry args={[0.08 * scale, 0.08 * scale, 0.02 * scale]} />
        <meshStandardMaterial color="#ff6666" />
      </mesh>
      {/* Right Ear */}
      <mesh position={[0.1 * scale, 0.22 * scale, 0.25 * scale]} rotation={[0.2, 0, -0.2]}>
        <boxGeometry args={[0.08 * scale, 0.08 * scale, 0.02 * scale]} />
        <meshStandardMaterial color="#ff6666" />
      </mesh>
    </group>
  );
}

// Global positions of starting collectibles relative to the house spawn point [-800, 35, -200]
// House interior bounds are roughly X: [-10, 10], Y: [0, 8], Z: [-10, 10]
export const INITIAL_COLLECTIBLES = [
  // Fireplace room collectibles (X: [-9, -4], Z: [-9, -2], Y: 0.1)
  { id: 'marsh-1', type: 'marshmallow', position: [-806.5, 35.25, -207.5], size: 0.2, meshScale: 1.0 },
  { id: 'marsh-2', type: 'marshmallow', position: [-808.0, 35.25, -205.0], size: 0.2, meshScale: 1.0 },
  
  // Living room center near curved bar (X: [-2, 2], Z: [-4, 4], Y: 0.1)
  { id: 'marsh-3', type: 'marshmallow', position: [-801.5, 35.25, -199.5], size: 0.2, meshScale: 1.0 },
  { id: 'marsh-4', type: 'marshmallow', position: [-798.5, 35.25, -201.0], size: 0.2, meshScale: 1.0 },
  
  // Graham Crackers on the floor (X: [-4, 4], Z: [-1, 6])
  { id: 'cracker-1', type: 'cracker', position: [-803.5, 35.2, -203.0], size: 0.35, meshScale: 1.0 },
  { id: 'cracker-2', type: 'cracker', position: [-796.0, 35.2, -197.5], size: 0.35, meshScale: 1.0 },
  
  // Curved kitchen breakfast bar counter surface (Y: 1.35)
  // local X: 3, Z: -2 inside kitchen space
  { id: 'chocolate-1', type: 'chocolate', position: [-797.0, 36.35, -202.0], size: 0.45, meshScale: 1.1 },
  
  // Raised deck collectibles (Y: 0.9, local Z: 8)
  { id: 'slipper-1', type: 'slipper', position: [-802.0, 35.9, -192.5], size: 0.4, meshScale: 1.2 },
  
  // Carport concrete floor collectibles (outside local X: -7, Z: 8, Y: 0)
  { id: 'marsh-5', type: 'marshmallow', position: [-807.5, 35.15, -191.0], size: 0.2, meshScale: 1.0 },
  { id: 'cracker-3', type: 'cracker', position: [-808.5, 35.15, -193.0], size: 0.35, meshScale: 1.0 },
];

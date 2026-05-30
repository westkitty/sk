import { useMemo } from 'react';
import * as THREE from 'three';
import { COLORS } from '../../constants.js';

export default function MountainBackdrop() {
  const ridgeGeometry = useMemo(() => makeRidgeGeometry(), []);
  const firMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: COLORS.fir, roughness: 0.95, side: THREE.DoubleSide }), []);
  const dryMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: COLORS.dryGrass, roughness: 0.95, side: THREE.DoubleSide }), []);
  const rockMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: '#777a7f', roughness: 0.9, side: THREE.DoubleSide }), []);
  return (
    <group name="rounded-mount-tzouhalem-backdrop" position={[35, 0, -180]}>
      <mesh geometry={ridgeGeometry} material={rockMaterial} position={[0, 0, 1]} receiveShadow />
      <mesh geometry={ridgeGeometry} material={firMaterial} position={[0, 6, 0]} scale={[0.94, 0.72, 1]} receiveShadow />
      <mesh geometry={ridgeGeometry} material={dryMaterial} position={[-20, 1.2, 2]} scale={[0.55, 0.34, 1]} receiveShadow />
      <HorizonFirs />
    </group>
  );
}

function makeRidgeGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(-210, 0);
  shape.lineTo(-175, 12);
  shape.bezierCurveTo(-150, 25, -118, 32, -82, 28);
  shape.bezierCurveTo(-42, 24, -28, 43, 16, 39);
  shape.bezierCurveTo(58, 36, 78, 24, 118, 30);
  shape.bezierCurveTo(150, 35, 180, 18, 220, 14);
  shape.lineTo(230, 0);
  shape.lineTo(-210, 0);
  return new THREE.ShapeGeometry(shape, 32);
}

function HorizonFirs() {
  const material = new THREE.MeshStandardMaterial({ color: COLORS.fir, roughness: 0.96 });
  const trees = Array.from({ length: 26 }).map((_, index) => ({
    x: -180 + index * 15 + Math.sin(index * 2.31) * 4,
    h: 6 + (index % 5) * 1.6,
    z: 0.3 + (index % 3) * 0.8
  }));
  return (
    <group>
      {trees.map((tree, index) => (
        <mesh key={index} material={material} position={[tree.x, tree.h / 2, tree.z]}>
          <coneGeometry args={[tree.h * 0.18, tree.h, 6]} />
        </mesh>
      ))}
    </group>
  );
}

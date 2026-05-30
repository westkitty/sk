import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { WeldedObjects } from '../world/items/CollectibleInstances.jsx';

export default function Katamari({ playerRef, itemsRef, version }) {
  const groupRef = useRef();
  const ballVisualRef = useRef();
  const ballMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: '#93af8d', roughness: 0.68, metalness: 0.02 }), []);
  const seamMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: '#6f8d70', roughness: 0.7 }), []);

  useFrame(() => {
    const player = playerRef.current;
    if (!player) return;
    groupRef.current.position.copy(player.position);
    groupRef.current.quaternion.copy(player.quaternion);
    const radius = player.radius;
    ballVisualRef.current.scale.setScalar(radius);
  });

  return (
    <group ref={groupRef} name="katamari-ball-root">
      <group ref={ballVisualRef}>
        <mesh castShadow receiveShadow material={ballMaterial}>
          <sphereGeometry args={[1, 24, 16]} />
        </mesh>
        <mesh material={seamMaterial} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.01, 0.015, 6, 48]} />
        </mesh>
        <mesh material={seamMaterial} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[1.012, 0.013, 6, 48]} />
        </mesh>
      </group>
      <WeldedObjects itemsRef={itemsRef} version={version} />
    </group>
  );
}

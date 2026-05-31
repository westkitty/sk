import React from 'react';
import * as THREE from 'three';
import { STATIC_COLLIDERS } from './mapLayout.js';

export function StaticColliderVisualizer({ showDebug = false }) {
  if (!showDebug) return null;

  return (
    <group name="static_collider_bounds">
      {STATIC_COLLIDERS.map((collider) => {
        const [minX, minY, minZ] = collider.min;
        const [maxX, maxY, maxZ] = collider.max;

        const width = maxX - minX;
        const height = maxY - minY;
        const depth = maxZ - minZ;

        const posX = minX + width / 2;
        const posY = minY + height / 2;
        const posZ = minZ + depth / 2;

        return (
          <mesh key={collider.id} position={[posX, posY, posZ]}>
            <boxGeometry args={[width, height, depth]} />
            <meshBasicMaterial
              color="#ff0055"
              wireframe
              transparent
              opacity={0.35}
              depthTest={false}
              side={THREE.DoubleSide}
            />
          </mesh>
        );
      })}
    </group>
  );
}

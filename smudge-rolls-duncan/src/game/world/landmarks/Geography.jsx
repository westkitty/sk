import React, { useMemo } from 'react';
import * as THREE from 'three';
import { COLORS } from '../../constants.js';

const grassMat = new THREE.MeshStandardMaterial({ color: COLORS.grass, roughness: 0.96 });
const dryGrassMat = new THREE.MeshStandardMaterial({ color: COLORS.dryGrass, roughness: 0.95 });
const gravelMat = new THREE.MeshStandardMaterial({ color: '#787d85', roughness: 0.9 });
const mudMat = new THREE.MeshStandardMaterial({ color: '#453a2b', roughness: 0.98 });
const bankMat = new THREE.MeshStandardMaterial({ color: '#ab9b7e', roughness: 0.9 }); // Sand/mud slope
const woodMat = new THREE.MeshStandardMaterial({ color: COLORS.cedar, roughness: 0.88 });
const postMat = new THREE.MeshStandardMaterial({ color: COLORS.cedarWeathered, roughness: 0.9 });
const reedGreenMat = new THREE.MeshStandardMaterial({ color: COLORS.fir, roughness: 0.9 });
const cattailBrownMat = new THREE.MeshStandardMaterial({ color: '#543b23', roughness: 0.95 });
const rockMat = new THREE.MeshStandardMaterial({ color: '#64748b', roughness: 0.92 });
const mountainMat = new THREE.MeshStandardMaterial({ color: '#163f25', roughness: 0.98 });

// Translucent shimmering water materials
const riverWaterMat = new THREE.MeshStandardMaterial({
  color: '#2563eb',
  roughness: 0.15,
  metalness: 0.6,
  transparent: true,
  opacity: 0.68
});

const marshWaterMat = new THREE.MeshStandardMaterial({
  color: '#1d4ed8',
  roughness: 0.22,
  metalness: 0.3,
  transparent: true,
  opacity: 0.72
});

export default function Geography() {
  return (
    <group name="duncan-cowichan-3d-geography">
      {/* 1. Valley Floor & West Hills Graded Slopes */}
      <ValleyBase />

      {/* 2. Mount Prevost & Mount Tzouhalem 3D boundary hills */}
      <MountainRanges />

      {/* 3. Winding Cowichan River Channel (South Waters) */}
      <CowichanRiver />

      {/* 4. Somenos Lake & Deep Marsh Basin (North-East Waters) */}
      <SomenosMarsh />
    </group>
  );
}

function ValleyBase() {
  return (
    <group>
      {/* Main Flat Valley Meadow Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, -15]} receiveShadow material={grassMat}>
        <planeGeometry args={[340, 240]} />
      </mesh>
      
      {/* West Hills - Elevated Grassy Base (Stoneridge Cul-de-sac region) */}
      {/* Visual representation of the West Hills using stepping layered plates */}
      {Array.from({ length: 4 }).map((_, i) => {
        const height = (i + 1) * 0.22;
        const xOffset = -150 - i * 15;
        const width = 80 - i * 10;
        return (
          <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[xOffset, height / 2, 0]} receiveShadow material={grassMat}>
            <planeGeometry args={[width, 240]} />
          </mesh>
        );
      })}
    </group>
  );
}

function MountainRanges() {
  return (
    <group name="mountain-peaks-3d">
      {/* Mount Prevost (North boundary, huge layered low-poly peaks) */}
      <group position={[-30, 0, -155]}>
        <mesh position={[-60, 22, -10]} castShadow material={mountainMat}>
          <coneGeometry args={[48, 44, 5]} />
        </mesh>
        <mesh position={[0, 28, -25]} castShadow material={mountainMat}>
          <coneGeometry args={[64, 56, 5]} />
        </mesh>
        <mesh position={[50, 18, -12]} castShadow material={mountainMat}>
          <coneGeometry args={[38, 36, 5]} />
        </mesh>
        {/* Rocky Granite Cliffs */}
        <mesh position={[0, 16, -10]} castShadow material={rockMat} rotation={[0.2, 0.4, -0.1]}>
          <boxGeometry args={[45, 12, 18]} />
        </mesh>
        <mesh position={[-50, 10, -5]} castShadow material={rockMat} rotation={[-0.1, -0.3, 0.2]}>
          <boxGeometry args={[25, 8, 14]} />
        </mesh>
      </group>

      {/* Mount Tzouhalem (East backdrop peaks) */}
      <group position={[140, 0, -140]} rotation={[0, -0.6, 0]}>
        <mesh position={[0, 16, -20]} castShadow material={mountainMat}>
          <coneGeometry args={[38, 32, 6]} />
        </mesh>
        <mesh position={[-25, 12, -10]} castShadow material={mountainMat}>
          <coneGeometry args={[26, 24, 6]} />
        </mesh>
        <mesh position={[25, 14, -15]} castShadow material={mountainMat}>
          <coneGeometry args={[32, 28, 6]} />
        </mesh>
      </group>

      {/* Garry Oak / Fir treeline along mountain foothills */}
      <group position={[10, 0, -135]}>
        {[-80, -50, -20, 10, 40, 70, 100].map((x, idx) => (
          <group key={idx} position={[x + Math.sin(idx) * 6, 0, Math.cos(idx) * 6]}>
            <mesh position={[0, 4, 0]} castShadow material={reedGreenMat}>
              <coneGeometry args={[2.2, 8, 5]} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

function CowichanRiver() {
  return (
    <group name="cowichan-river-south">
      {/* 1. Recessed Riverbed Channel Floor at Y: -1.6 */}
      <mesh position={[0, -1.58, 104]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={gravelMat}>
        <planeGeometry args={[340, 20]} />
      </mesh>

      {/* 2. Sloped Banks (North Bank) */}
      <mesh position={[0, -0.8, 93]} rotation={[0.4, 0, 0]} receiveShadow material={bankMat}>
        <boxGeometry args={[340, 0.2, 3.2]} />
      </mesh>
      
      {/* Sloped Banks (South Bank) */}
      <mesh position={[0, -0.8, 115]} rotation={[-0.4, 0, 0]} receiveShadow material={bankMat}>
        <boxGeometry args={[340, 0.2, 3.2]} />
      </mesh>

      {/* 3. Water surface (Teal blue translucent plane at Y: -0.2) */}
      <mesh position={[0, -0.22, 104]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={riverWaterMat}>
        <planeGeometry args={[340, 20.8]} />
      </mesh>

      {/* 4. Riverbed boulders and gravelbars */}
      <group position={[0, -1.5, 104]}>
        {[-140, -90, -40, 10, 60, 110].map((x, idx) => {
          const scale = 1.0 + (idx % 3) * 0.45;
          return (
            <mesh key={idx} position={[x, 0.2, Math.sin(idx) * 4]} castShadow material={rockMat}>
              <boxGeometry args={[2.5 * scale, 1.2 * scale, 2.2 * scale]} />
            </mesh>
          );
        })}
      </group>

      {/* 5. Rustic Wooden Footbridge at X: 0, Z: 104 */}
      <group position={[0, 0, 104]}>
        {/* Support Pilings */}
        <mesh position={[-3.8, -0.8, 0]} castShadow material={postMat}>
          <cylinderGeometry args={[0.22, 0.22, 2.0, 8]} />
        </mesh>
        <mesh position={[3.8, -0.8, 0]} castShadow material={postMat}>
          <cylinderGeometry args={[0.22, 0.22, 2.0, 8]} />
        </mesh>
        
        {/* Bridge deck walk plane */}
        <mesh position={[0, 0.26, 0]} castShadow material={woodMat}>
          <boxGeometry args={[9.5, 0.16, 2.8]} />
        </mesh>

        {/* Handrails (Left & Right) */}
        <mesh position={[0, 1.1, -1.35]} castShadow material={woodMat}>
          <boxGeometry args={[9.5, 0.1, 0.12]} />
        </mesh>
        <mesh position={[0, 1.1, 1.35]} castShadow material={woodMat}>
          <boxGeometry args={[9.5, 0.1, 0.12]} />
        </mesh>
        {/* Handrail posts */}
        {[-4.2, -1.4, 1.4, 4.2].map((x) => (
          <group key={x}>
            <mesh position={[x, 0.65, -1.35]} castShadow material={woodMat}>
              <boxGeometry args={[0.14, 0.9, 0.14]} />
            </mesh>
            <mesh position={[x, 0.65, 1.35]} castShadow material={woodMat}>
              <boxGeometry args={[0.14, 0.9, 0.14]} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

function SomenosMarsh() {
  const marshCenterX = 122;
  const marshCenterZ = -128;
  const marshRadius = 36;

  // Generate reeds positions procedurally around the shallow marsh ring
  const reeds = useMemo(() => {
    const list = [];
    const count = 52;
    for (let i = 0; i < count; i += 1) {
      const angle = (i / count) * Math.PI * 2 + Math.sin(i * 1.5) * 0.14;
      const ringRadius = marshRadius - 4 + Math.cos(i * 2.8) * 3;
      const x = marshCenterX + Math.cos(angle) * ringRadius;
      const z = marshCenterZ + Math.sin(angle) * ringRadius;
      // Slopes down towards center, Y level corresponding to getTerrainHeight
      const dist = Math.hypot(x - marshCenterX, z - marshCenterZ);
      const t = dist / marshRadius;
      const y = -1.5 * (1 - t * t);
      list.push({ x, y, z, height: 1.2 + Math.abs(Math.sin(i)) * 0.8 });
    }
    return list;
  }, []);

  return (
    <group name="somenos-marsh-northeast">
      {/* 1. Deep Recessed Muddy Marsh Basin floor at Y: -1.5 */}
      <mesh position={[marshCenterX, -1.48, marshCenterZ]} receiveShadow material={mudMat}>
        <cylinderGeometry args={[marshRadius, marshRadius + 3, 0.1, 24]} />
      </mesh>

      {/* 2. Translucent Blue-Green Marsh Water surface at Y: -0.1 */}
      <mesh position={[marshCenterX, -0.11, marshCenterZ]} receiveShadow material={marshWaterMat}>
        <cylinderGeometry args={[marshRadius + 1.2, marshRadius + 1.2, 0.08, 24]} />
      </mesh>

      {/* 3. Reeds and Cattails clustered around the edges */}
      {reeds.map((r, index) => (
        <group key={index} position={[r.x, r.y, r.z]}>
          {/* Green Reed Stem */}
          <mesh position={[0, r.height / 2, 0]} castShadow material={reedGreenMat}>
            <cylinderGeometry args={[0.05, 0.07, r.height, 5]} />
          </mesh>
          {/* Brown Cattail top hotdog */}
          <mesh position={[0, r.height + 0.1, 0]} castShadow material={cattailBrownMat}>
            <cylinderGeometry args={[0.08, 0.08, 0.35, 6]} />
          </mesh>
        </group>
      ))}

      {/* 4. Weathered Logs floating in the Marsh */}
      <group position={[marshCenterX, -0.15, marshCenterZ]}>
        <mesh position={[-8, 0.05, 6]} rotation={[0.1, 0.6, -0.05]} castShadow material={postMat}>
          <cylinderGeometry args={[0.3, 0.34, 6.2, 6]} />
        </mesh>
        <mesh position={[12, 0.05, -12]} rotation={[0.05, -1.2, 0.1]} castShadow material={postMat}>
          <cylinderGeometry args={[0.26, 0.28, 5.0, 6]} />
        </mesh>
        <mesh position={[-6, 0.05, -18]} rotation={[-0.1, 2.1, 0.05]} castShadow material={postMat}>
          <cylinderGeometry args={[0.32, 0.32, 7.5, 6]} />
        </mesh>
      </group>

      {/* 5. Submerged Collectibles Sitting on the Marsh Floor (Visual mesh references) */}
      {/* These match the items spawned in itemGenerator.js under communityCentre/transition zones */}
      <group position={[marshCenterX, -1.42, marshCenterZ]}>
        {/* Sunken rubber boots, soda cans, and fish details */}
        <mesh position={[-12, 0.12, 4]} rotation={[1.2, 0.3, 0.5]} material={new THREE.MeshStandardMaterial({ color: '#ef4444', roughness: 0.6 })}>
          {/* Sunken Red Soda Can */}
          <cylinderGeometry args={[0.16, 0.16, 0.44, 8]} />
        </mesh>
        <mesh position={[5, 0.14, 12]} rotation={[0.8, -0.6, 1.2]} material={new THREE.MeshStandardMaterial({ color: '#4b5563', roughness: 0.9 })}>
          {/* Lost Boot */}
          <boxGeometry args={[0.22, 0.38, 0.55]} />
        </mesh>
        <mesh position={[-2, 0.1, -12]} rotation={[0.1, 1.4, 0.2]} material={new THREE.MeshStandardMaterial({ color: '#2563eb', roughness: 0.4 })}>
          {/* Sunken Soda Can */}
          <cylinderGeometry args={[0.16, 0.16, 0.44, 8]} />
        </mesh>
        <mesh position={[14, 0.08, -6]} rotation={[0.2, 0.2, -0.5]} material={new THREE.MeshStandardMaterial({ color: '#14b8a6', roughness: 0.5 })}>
          {/* Lost glass bottle */}
          <cylinderGeometry args={[0.08, 0.14, 0.62, 8]} />
        </mesh>
      </group>

      {/* 6. Wooden viewing Boardwalk extending over Marsh waters */}
      <group position={[marshCenterX - 18, 0, marshCenterZ + 16]} rotation={[0, -Math.PI / 4, 0]}>
        {/* Boardwalk Support Post pillars */}
        {[-6, -2, 2, 6].map((x) => (
          <group key={x} position={[x, 0, 0]}>
            <mesh position={[0, -0.8, -1.1]} castShadow material={postMat}>
              <cylinderGeometry args={[0.16, 0.16, 2.0, 8]} />
            </mesh>
            <mesh position={[0, -0.8, 1.1]} castShadow material={postMat}>
              <cylinderGeometry args={[0.16, 0.16, 2.0, 8]} />
            </mesh>
          </group>
        ))}

        {/* Boardwalk wooden plank deck Y: 0.26 */}
        <mesh position={[0, 0.26, 0]} castShadow material={woodMat}>
          <boxGeometry args={[14.2, 0.15, 2.4]} />
        </mesh>

        {/* Handrail barriers */}
        <mesh position={[0, 1.05, -1.15]} castShadow material={woodMat}>
          <boxGeometry args={[14.2, 0.1, 0.1]} />
        </mesh>
        <mesh position={[0, 1.05, 1.15]} castShadow material={woodMat}>
          <boxGeometry args={[14.2, 0.1, 0.1]} />
        </mesh>
        {[-6.8, -3.4, 0, 3.4, 6.8].map((x) => (
          <group key={x}>
            <mesh position={[x, 0.62, -1.15]} castShadow material={woodMat}>
              <boxGeometry args={[0.12, 0.82, 0.12]} />
            </mesh>
            <mesh position={[x, 0.62, 1.15]} castShadow material={woodMat}>
              <boxGeometry args={[0.12, 0.82, 0.12]} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

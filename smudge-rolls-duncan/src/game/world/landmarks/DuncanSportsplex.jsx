import * as THREE from 'three';
import { COLORS } from '../../constants.js';

const trackMat = new THREE.MeshStandardMaterial({ color: '#c75952', roughness: 0.88 }); // clay red track
const grassMat = new THREE.MeshStandardMaterial({ color: COLORS.grass, roughness: 0.9 });
const lineMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9 });
const aluminumMat = new THREE.MeshStandardMaterial({ color: '#cfd2d6', roughness: 0.35, metalness: 0.4 });
const supportMat = new THREE.MeshStandardMaterial({ color: '#5e6166', roughness: 0.6 });
const padMat = new THREE.MeshStandardMaterial({ color: '#2563eb', roughness: 0.72 }); // blue high jump pad

export default function DuncanSportsplex() {
  // Positions the sportsplex landmark
  // Zone center is [114, 0, -25], size [84, 52]
  return (
    <group name="duncan-sportsplex-landmark" position={[114, 0, -25]}>
      {/* Red Running Track Base */}
      <mesh receiveShadow position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[56, 36]} />
        <primitive object={trackMat} attach="material" />
      </mesh>

      {/* Inner Green Field (sloped or rounded edges would be cool, but box is fine for retro low-poly) */}
      <mesh receiveShadow position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[44, 24]} />
        <primitive object={grassMat} attach="material" />
      </mesh>

      {/* White Lane Separation lines (approximate nested rectangles to represent lanes) */}
      {/* Outer Lane Line */}
      <group position={[0, 0.022, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[17.2, 0.12, 4, 32]} />
          <primitive object={lineMat} attach="material" />
        </mesh>
        {/* Inner Lane Line */}
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[14.8, 0.12, 4, 32]} />
          <primitive object={lineMat} attach="material" />
        </mesh>
      </group>

      {/* Spectator Bleachers (West side of the track) */}
      <group name="bleachers" position={[-23, 0, 0]}>
        {/* Tier 1 */}
        <mesh castShadow receiveShadow position={[0, 0.26, -4]}>
          <boxGeometry args={[1.2, 0.52, 12]} />
          <primitive object={aluminumMat} attach="material" />
        </mesh>
        {/* Tier 2 */}
        <mesh castShadow receiveShadow position={[-0.8, 0.74, -4]}>
          <boxGeometry args={[1.2, 1.0, 12]} />
          <primitive object={aluminumMat} attach="material" />
        </mesh>
        {/* Tier 3 */}
        <mesh castShadow receiveShadow position={[-1.6, 1.25, -4]}>
          <boxGeometry args={[1.2, 1.5, 12]} />
          <primitive object={aluminumMat} attach="material" />
        </mesh>
        {/* Supports */}
        {[-5.2, -1.8, 1.8, 5.2].map((z) => (
          <mesh key={z} castShadow position={[-2.3, 0.9, -4 + z]}>
            <boxGeometry args={[0.1, 1.8, 0.1]} />
            <primitive object={supportMat} attach="material" />
          </mesh>
        ))}
      </group>

      {/* High Jump Setup (North side of the inner field) */}
      <group name="high-jump-area" position={[8, 0.02, 6]}>
        {/* Blue Crash Mat */}
        <mesh castShadow position={[0, 0.3, 0]}>
          <boxGeometry args={[3.2, 0.6, 2.0]} />
          <primitive object={padMat} attach="material" />
        </mesh>
        {/* Standards (Left & Right poles) */}
        <mesh castShadow position={[-1.8, 0.72, 1.1]}>
          <cylinderGeometry args={[0.04, 0.04, 1.45, 6]} />
          <primitive object={supportMat} attach="material" />
        </mesh>
        <mesh castShadow position={[1.8, 0.72, 1.1]}>
          <cylinderGeometry args={[0.04, 0.04, 1.45, 6]} />
          <primitive object={supportMat} attach="material" />
        </mesh>
        {/* Crossbar */}
        <mesh castShadow position={[0, 1.2, 1.1]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.02, 0.02, 3.6, 4]} />
          <primitive object={lineMat} attach="material" />
        </mesh>
      </group>
{/* Sandpit Runway (East side of track) */}
<group name="sandpit-runway" position={[12, 0.02, -2]}>
  <mesh castShadow receiveShadow position={[0, 0.05, 0]} rotation={[-Math.PI/2,0,0]}>
    <boxGeometry args={[4, 0.1, 2]} />
    <primitive object={padMat} attach="material" />
  </mesh>
</group>
{/* Discus Throwing Circle (West side) */}
<group name="discus-circle" position={[-12,0.02, -2]}>
  <mesh castShadow receiveShadow position={[0,0.05,0]} rotation={[-Math.PI/2,0,0]}>
    <circleGeometry args={[1.5, 32]} />
    <primitive object={grassMat} attach="material" />
  </mesh>
</group>
{/* Lane Numbers */}
<group name="lane-numbers" position={[0,0.03,0]}>
  <mesh position={[-28,0,0]}>
    <boxGeometry args={[0.2,0.5,0.05]} />
    <primitive object={lineMat} attach="material" />
  </mesh>
  <mesh position={[-14,0,0]}>
    <boxGeometry args={[0.2,0.5,0.05]} />
    <primitive object={lineMat} attach="material" />
  </mesh>
</group>
{/* Wooden support panels behind bleachers */}
<group name="bleacher-supports" position={[-23,0,0]}>
  <mesh castShadow position={[-0.5,0.5,-5]} rotation={[-Math.PI/2,0,0]}>
    <boxGeometry args={[0.2,1,5]} />
    <primitive object={supportMat} attach="material" />
  </mesh>
</group>

      {/* Scattered Track Hurdles (placed on the running lanes) */}
      {[-8, -4, 0, 4, 8].map((zOffset, index) => {
        const x = 16.0;
        const z = -6.0 + zOffset;
        return (
          <group key={index} position={[x, 0.02, z]} rotation={[0, Math.PI / 2, 0]}>
            {/* Hurdle Crossbar */}
            <mesh castShadow position={[0, 0.72, 0]}>
              <boxGeometry args={[1.2, 0.1, 0.04]} />
              <primitive object={lineMat} attach="material" />
            </mesh>
            <mesh castShadow position={[-0.55, 0.36, 0]}>
              <boxGeometry args={[0.04, 0.72, 0.04]} />
              <primitive object={supportMat} attach="material" />
            </mesh>
            <mesh castShadow position={[0.55, 0.36, 0]}>
              <boxGeometry args={[0.04, 0.72, 0.04]} />
              <primitive object={supportMat} attach="material" />
            </mesh>
            <mesh castShadow position={[-0.55, 0.02, 0.2]}>
              <boxGeometry args={[0.04, 0.04, 0.45]} />
              <primitive object={supportMat} attach="material" />
            </mesh>
            <mesh castShadow position={[0.55, 0.02, 0.2]}>
              <boxGeometry args={[0.04, 0.04, 0.45]} />
              <primitive object={supportMat} attach="material" />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

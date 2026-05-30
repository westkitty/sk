import * as THREE from 'three';
import { COLORS } from '../../constants.js';

const dirtMat = new THREE.MeshStandardMaterial({ color: '#d2b48c', roughness: 0.9 }); // tan clay dirt
const baseMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9 });
const metalMat = new THREE.MeshStandardMaterial({ color: '#a0a0a5', roughness: 0.4, metalness: 0.5 });
const lightMat = new THREE.MeshStandardMaterial({ color: '#ffffe0', emissive: '#ffffe0', roughness: 0.2 });
const darkMat = new THREE.MeshStandardMaterial({ color: '#333336', roughness: 0.8 });
const dugoutRoofMat = new THREE.MeshStandardMaterial({ color: '#4c5357', roughness: 0.7 });
const dugoutWallMat = new THREE.MeshStandardMaterial({ color: '#8a9499', roughness: 0.8 });
const yellowPoleMat = new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.5 }); // bright yellow foul pole
const scoreboardBoardMat = new THREE.MeshStandardMaterial({ color: '#1b3f22', roughness: 0.9 }); // scoreboard green
const redLedMat = new THREE.MeshStandardMaterial({ color: '#ef4444', emissive: '#ef4444', roughness: 0.1 }); // score lights

export default function EvansPark() {
  // Positions the sports fields on the eastern half of the somenosFields zone
  // Zone center is [0, 0, -118], size [140, 52]. We set Evans Park at [36, 0, -118]
  return (
    <group name="evans-park-sportsplex-landmark" position={[36, 0, -118]}>
      {/* Grassy field plane base (slightly elevated above zero to prevent Z-fighting) */}
      <mesh receiveShadow position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[44, 28]} />
        <meshStandardMaterial color="#4d7b41" roughness={0.9} />
      </mesh>

      {/* Baseball Diamond Dirt Infield */}
      <group position={[-12, 0.02, 0]}>
        <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[6.5, 16]} />
          <primitive object={dirtMat} attach="material" />
        </mesh>
        {/* Pitcher's Mound */}
        <mesh castShadow receiveShadow position={[0, 0.08, 0]}>
          <cylinderGeometry args={[0.8, 1.2, 0.16, 8]} />
          <primitive object={dirtMat} attach="material" />
        </mesh>
        <mesh position={[0, 0.17, 0]}>
          <boxGeometry args={[0.4, 0.02, 0.12]} />
          <primitive object={baseMat} attach="material" />
        </mesh>

        {/* Bases (1st, 2nd, 3rd, and Home Plate) */}
        {/* Home Plate */}
        <mesh position={[0, 0.03, 4.4]} rotation={[-Math.PI / 2, 0, Math.PI / 4]}>
          <boxGeometry args={[0.3, 0.3, 0.02]} />
          <primitive object={baseMat} attach="material" />
        </mesh>
        {/* First Base */}
        <mesh position={[3.2, 0.03, 1.2]}>
          <boxGeometry args={[0.3, 0.02, 0.3]} />
          <primitive object={baseMat} attach="material" />
        </mesh>
        {/* Second Base */}
        <mesh position={[0, 0.03, -2.0]}>
          <boxGeometry args={[0.3, 0.02, 0.3]} />
          <primitive object={baseMat} attach="material" />
        </mesh>
        {/* Third Base */}
        <mesh position={[-3.2, 0.03, 1.2]}>
          <boxGeometry args={[0.3, 0.02, 0.3]} />
          <primitive object={baseMat} attach="material" />
        </mesh>

        {/* Baseball Backstop Cage */}
        <group position={[0, 0, 4.8]}>
          <mesh castShadow position={[0, 1.6, 0.1]}>
            <boxGeometry args={[2.8, 3.2, 0.06]} />
            <primitive object={metalMat} attach="material" />
          </mesh>
          <mesh castShadow position={[-1.3, 1.6, -0.6]} rotation={[0, 0.6, 0]}>
            <boxGeometry args={[1.8, 3.2, 0.06]} />
            <primitive object={metalMat} attach="material" />
          </mesh>
          <mesh castShadow position={[1.3, 1.6, -0.6]} rotation={[0, -0.6, 0]}>
            <boxGeometry args={[1.8, 3.2, 0.06]} />
            <primitive object={metalMat} attach="material" />
          </mesh>
        </group>

        {/* 1st Base Player Dugout */}
        <group position={[5.6, 0, 4.2]} rotation={[0, -Math.PI / 4, 0]}>
          {/* Back wall */}
          <mesh castShadow position={[0, 0.72, 0.55]}>
            <boxGeometry args={[2.2, 1.45, 0.12]} />
            <primitive object={dugoutWallMat} attach="material" />
          </mesh>
          {/* Side walls */}
          <mesh castShadow position={[-1.04, 0.72, 0]}>
            <boxGeometry args={[0.12, 1.45, 1.0]} />
            <primitive object={dugoutWallMat} attach="material" />
          </mesh>
          <mesh castShadow position={[1.04, 0.72, 0]}>
            <boxGeometry args={[0.12, 1.45, 1.0]} />
            <primitive object={dugoutWallMat} attach="material" />
          </mesh>
          {/* Bench seat */}
          <mesh castShadow position={[0, 0.38, 0.1]}>
            <boxGeometry args={[1.86, 0.08, 0.34]} />
            <primitive object={dirtMat} attach="material" />
          </mesh>
          {/* Roof */}
          <mesh castShadow position={[0, 1.48, 0]}>
            <boxGeometry args={[2.3, 0.08, 1.2]} />
            <primitive object={dugoutRoofMat} attach="material" />
          </mesh>
        </group>

        {/* 3rd Base Player Dugout */}
        <group position={[-5.6, 0, 4.2]} rotation={[0, Math.PI / 4, 0]}>
          {/* Back wall */}
          <mesh castShadow position={[0, 0.72, 0.55]}>
            <boxGeometry args={[2.2, 1.45, 0.12]} />
            <primitive object={dugoutWallMat} attach="material" />
          </mesh>
          {/* Side walls */}
          <mesh castShadow position={[-1.04, 0.72, 0]}>
            <boxGeometry args={[0.12, 1.45, 1.0]} />
            <primitive object={dugoutWallMat} attach="material" />
          </mesh>
          <mesh castShadow position={[1.04, 0.72, 0]}>
            <boxGeometry args={[0.12, 1.45, 1.0]} />
            <primitive object={dugoutWallMat} attach="material" />
          </mesh>
          {/* Bench seat */}
          <mesh castShadow position={[0, 0.38, 0.1]}>
            <boxGeometry args={[1.86, 0.08, 0.34]} />
            <primitive object={dirtMat} attach="material" />
          </mesh>
          {/* Roof */}
          <mesh castShadow position={[0, 1.48, 0]}>
            <boxGeometry args={[2.3, 0.08, 1.2]} />
            <primitive object={dugoutRoofMat} attach="material" />
          </mesh>
        </group>

        {/* Outfield Yellow Foul Poles */}
        <mesh castShadow position={[6.0, 2.1, -6.0]}>
          <cylinderGeometry args={[0.06, 0.06, 4.2, 4]} />
          <primitive object={yellowPoleMat} attach="material" />
        </mesh>
        <mesh castShadow position={[-6.0, 2.1, -6.0]}>
          <cylinderGeometry args={[0.06, 0.06, 4.2, 4]} />
          <primitive object={yellowPoleMat} attach="material" />
        </mesh>
      </group>

      {/* Retro Community Sports Scoreboard */}
      <group name="scoreboard" position={[0, 0, -12.5]}>
        {/* Support Posts */}
        <mesh castShadow position={[-1.4, 2.1, 0]}>
          <cylinderGeometry args={[0.08, 0.1, 4.2, 4]} />
          <primitive object={darkMat} attach="material" />
        </mesh>
        <mesh castShadow position={[1.4, 2.1, 0]}>
          <cylinderGeometry args={[0.08, 0.1, 4.2, 4]} />
          <primitive object={darkMat} attach="material" />
        </mesh>
        {/* Main Board */}
        <mesh castShadow position={[0, 3.8, 0]}>
          <boxGeometry args={[3.8, 1.8, 0.16]} />
          <primitive object={scoreboardBoardMat} attach="material" />
        </mesh>
        <mesh castShadow position={[0, 4.75, 0]}>
          <boxGeometry args={[2.8, 0.3, 0.2]} />
          <primitive object={darkMat} attach="material" />
        </mesh>
        {/* Stylized Score LEDs (Home 07 - Away 04) */}
        {/* Home text representation block */}
        <mesh position={[-0.95, 4.15, 0.1]}>
          <boxGeometry args={[0.9, 0.15, 0.04]} />
          <primitive object={baseMat} attach="material" />
        </mesh>
        {/* Home Score LED digit blocks */}
        <mesh position={[-0.95, 3.75, 0.1]}>
          <boxGeometry args={[0.42, 0.42, 0.04]} />
          <primitive object={redLedMat} attach="material" />
        </mesh>
        {/* Guest text representation block */}
        <mesh position={[0.95, 4.15, 0.1]}>
          <boxGeometry args={[0.9, 0.15, 0.04]} />
          <primitive object={baseMat} attach="material" />
        </mesh>
        {/* Guest Score LED digit blocks */}
        <mesh position={[0.95, 3.75, 0.1]}>
          <boxGeometry args={[0.42, 0.42, 0.04]} />
          <primitive object={redLedMat} attach="material" />
        </mesh>
        {/* Inning representation block */}
        <mesh position={[0, 3.55, 0.1]}>
          <boxGeometry args={[0.3, 0.3, 0.04]} />
          <primitive object={redLedMat} attach="material" />
        </mesh>
      </group>

      {/* Soccer/Football Field Markings (Center & East area) */}
      <group position={[10, 0.02, 0]}>
        {/* Boundary outlines */}
        <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[18, 22]} />
          <meshStandardMaterial color="#426d36" roughness={0.9} />
        </mesh>
        {/* Center Line */}
        <mesh position={[0, 0.01, 0]}>
          <boxGeometry args={[0.1, 0.02, 22]} />
          <primitive object={baseMat} attach="material" />
        </mesh>
        {/* Center Circle */}
        <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[3.2, 0.08, 4, 16]} />
          <primitive object={baseMat} attach="material" />
        </mesh>

        {/* Soccer Goals */}
        <group position={[-9, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <mesh castShadow position={[-1.2, 0.9, 0]}>
            <boxGeometry args={[0.08, 1.8, 0.08]} />
            <primitive object={baseMat} attach="material" />
          </mesh>
          <mesh castShadow position={[1.2, 0.9, 0]}>
            <boxGeometry args={[0.08, 1.8, 0.08]} />
            <primitive object={baseMat} attach="material" />
          </mesh>
          <mesh castShadow position={[0, 1.8, 0]}>
            <boxGeometry args={[2.48, 0.08, 0.08]} />
            <primitive object={baseMat} attach="material" />
          </mesh>
          {/* Net Back Support tubes */}
          <mesh castShadow position={[-1.2, 0.95, -0.6]} rotation={[-0.4, 0, 0]}>
            <cylinderGeometry args={[0.03, 0.03, 2.1, 4]} />
            <primitive object={metalMat} attach="material" />
          </mesh>
          <mesh castShadow position={[1.2, 0.95, -0.6]} rotation={[-0.4, 0, 0]}>
            <cylinderGeometry args={[0.03, 0.03, 2.1, 4]} />
            <primitive object={metalMat} attach="material" />
          </mesh>
          <mesh castShadow position={[0, 0.04, -1.2]}>
            <boxGeometry args={[2.4, 0.08, 0.08]} />
            <primitive object={baseMat} attach="material" />
          </mesh>
        </group>
        <group position={[9, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <mesh castShadow position={[-1.2, 0.9, 0]}>
            <boxGeometry args={[0.08, 1.8, 0.08]} />
            <primitive object={baseMat} attach="material" />
          </mesh>
          <mesh castShadow position={[1.2, 0.9, 0]}>
            <boxGeometry args={[0.08, 1.8, 0.08]} />
            <primitive object={baseMat} attach="material" />
          </mesh>
          <mesh castShadow position={[0, 1.8, 0]}>
            <boxGeometry args={[2.48, 0.08, 0.08]} />
            <primitive object={baseMat} attach="material" />
          </mesh>
          <mesh castShadow position={[-1.2, 0.95, -0.6]} rotation={[-0.4, 0, 0]}>
            <cylinderGeometry args={[0.03, 0.03, 2.1, 4]} />
            <primitive object={metalMat} attach="material" />
          </mesh>
          <mesh castShadow position={[1.2, 0.95, -0.6]} rotation={[-0.4, 0, 0]}>
            <cylinderGeometry args={[0.03, 0.03, 2.1, 4]} />
            <primitive object={metalMat} attach="material" />
          </mesh>
          <mesh castShadow position={[0, 0.04, -1.2]}>
            <boxGeometry args={[2.4, 0.08, 0.08]} />
            <primitive object={baseMat} attach="material" />
          </mesh>
        </group>
      </group>

      {/* Field Floodlights / Tall Stadium Lights */}
      {[-20, 20].map((x) =>
        [-13, 13].map((z) => (
          <group key={`${x}_${z}`} position={[x, 0, z]}>
            <mesh castShadow position={[0, 4.4, 0]}>
              <cylinderGeometry args={[0.1, 0.16, 8.8, 6]} />
              <primitive object={metalMat} attach="material" />
            </mesh>
            {/* Light head box */}
            <mesh castShadow position={[0, 8.8, 0]}>
              <boxGeometry args={[0.9, 0.38, 0.52]} />
              <primitive object={darkMat} attach="material" />
            </mesh>
            <mesh position={[0, 8.65, 0.18]} rotation={[0.3, 0, 0]}>
              <boxGeometry args={[0.78, 0.1, 0.38]} />
              <primitive object={lightMat} attach="material" />
            </mesh>
          </group>
        ))
      )}
    </group>
  );
}

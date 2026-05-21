import * as THREE from 'three';
import { COLORS } from '../../constants.js';

const steelMat = new THREE.MeshStandardMaterial({ color: '#55555a', roughness: 0.4, metalness: 0.7 });
const woodMat = new THREE.MeshStandardMaterial({ color: COLORS.cedar, roughness: 0.8 });
const stoneMat = new THREE.MeshStandardMaterial({ color: '#ababaf', roughness: 0.85 });
const redCabooseMat = new THREE.MeshStandardMaterial({ color: '#b91c1c', roughness: 0.7 }); // bright heritage red
const darkRoofMat = new THREE.MeshStandardMaterial({ color: '#27272a', roughness: 0.9 });

export default function RailwayPark() {
  // Positions the Charles Hoey Railway Park landmark
  // Zone center is [-36, 0, -32], size [54, 30]
  return (
    <group name="charles-hoey-railway-park-landmark" position={[-36, 0, -32]}>
      {/* Stone Cenotaph Monument (Centerpiece) */}
      <group name="cenotaph-monument" position={[0, 0, 0]}>
        {/* Tier 1 base */}
        <mesh castShadow receiveShadow position={[0, 0.16, 0]}>
          <boxGeometry args={[2.2, 0.32, 2.2]} />
          <primitive object={stoneMat} attach="material" />
        </mesh>
        {/* Tier 2 mid */}
        <mesh castShadow receiveShadow position={[0, 0.52, 0]}>
          <boxGeometry args={[1.6, 0.4, 1.6]} />
          <primitive object={stoneMat} attach="material" />
        </mesh>
        {/* Main Pillar */}
        <mesh castShadow position={[0, 1.62, 0]}>
          <boxGeometry args={[0.94, 1.8, 0.94]} />
          <primitive object={stoneMat} attach="material" />
        </mesh>
        {/* Capstone */}
        <mesh castShadow position={[0, 2.62, 0]}>
          <boxGeometry args={[1.08, 0.2, 1.08]} />
          <primitive object={stoneMat} attach="material" />
        </mesh>
      </group>

      {/* Historic Red Caboose Display (on static tracks) */}
      <group name="display-caboose" position={[-16, 0, -6]} rotation={[0, 0.05, 0]}>
        {/* Track rails */}
        <mesh position={[0, 0.04, -0.65]}>
          <boxGeometry args={[10.2, 0.08, 0.08]} />
          <primitive object={steelMat} attach="material" />
        </mesh>
        <mesh position={[0, 0.04, 0.65]}>
          <boxGeometry args={[10.2, 0.08, 0.08]} />
          <primitive object={steelMat} attach="material" />
        </mesh>
        {/* Wooden Ties */}
        {[-4.5, -3.0, -1.5, 0, 1.5, 3.0, 4.5].map((xTie) => (
          <mesh key={xTie} castShadow receiveShadow position={[xTie, 0.02, 0]}>
            <boxGeometry args={[0.24, 0.04, 1.8]} />
            <primitive object={woodMat} attach="material" />
          </mesh>
        ))}

        {/* Caboose Car Body */}
        <mesh castShadow receiveShadow position={[0, 1.25, 0]}>
          <boxGeometry args={[5.2, 1.5, 1.85]} />
          <primitive object={redCabooseMat} attach="material" />
        </mesh>
        {/* Caboose Roof */}
        <mesh castShadow position={[0, 2.05, 0]}>
          <boxGeometry args={[5.4, 0.1, 1.95]} />
          <primitive object={darkRoofMat} attach="material" />
        </mesh>
        {/* Cupola on roof */}
        <mesh castShadow position={[0, 2.25, 0]}>
          <boxGeometry args={[1.4, 0.4, 1.3]} />
          <primitive object={redCabooseMat} attach="material" />
        </mesh>
        <mesh castShadow position={[0, 2.48, 0]}>
          <boxGeometry args={[1.45, 0.06, 1.35]} />
          <primitive object={darkRoofMat} attach="material" />
        </mesh>

        {/* Wheels */}
        {[-1.8, 1.8].map((xWheelGroup) =>
          [-0.6, 0.6].map((zWheel) => (
            <mesh
              key={`${xWheelGroup}_${zWheel}`}
              castShadow
              position={[xWheelGroup, 0.38, zWheel]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <cylinderGeometry args={[0.38, 0.38, 0.1, 8]} />
              <primitive object={steelMat} attach="material" />
            </mesh>
          ))
        )}
      </group>

      {/* Historic Station Baggage Carts */}
      <group name="heritage-baggage-cart" position={[12, 0, 4]} rotation={[0, -0.4, 0]}>
        {/* Cart bed */}
        <mesh castShadow receiveShadow position={[0, 0.38, 0]}>
          <boxGeometry args={[0.82, 0.08, 1.35]} />
          <primitive object={woodMat} attach="material" />
        </mesh>
        {/* Side wood slats */}
        <mesh castShadow position={[-0.38, 0.68, 0]}>
          <boxGeometry args={[0.04, 0.52, 1.35]} />
          <primitive object={woodMat} attach="material" />
        </mesh>
        <mesh castShadow position={[0.38, 0.68, 0]}>
          <boxGeometry args={[0.04, 0.52, 1.35]} />
          <primitive object={woodMat} attach="material" />
        </mesh>
        {/* Iron wheels */}
        {[-0.36, 0.36].map((xPos) =>
          [-0.45, 0.45].map((zPos) => (
            <mesh
              key={`${xPos}_${zPos}`}
              castShadow
              position={[xPos, 0.18, zPos]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <cylinderGeometry args={[0.18, 0.18, 0.06, 6]} />
              <primitive object={steelMat} attach="material" />
            </mesh>
          ))
        )}
      </group>

      {/* Classic Park Benches */}
      {[-8, 8].map((xOffset) => (
        <group key={xOffset} position={[xOffset, 0, -8]} rotation={[0, 0, 0]}>
          <mesh castShadow receiveShadow position={[0, 0.45, 0]}>
            <boxGeometry args={[1.5, 0.06, 0.32]} />
            <primitive object={woodMat} attach="material" />
          </mesh>
          <mesh castShadow position={[0, 0.8, -0.22]}>
            <boxGeometry args={[1.5, 0.06, 0.22]} />
            <primitive object={woodMat} attach="material" />
          </mesh>
          {[-0.65, 0.65].map((legX) => (
            <mesh key={legX} castShadow position={[legX, 0.38, -0.1]}>
              <boxGeometry args={[0.08, 0.76, 0.08]} />
              <primitive object={steelMat} attach="material" />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

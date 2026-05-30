import * as THREE from 'three';
import { COLORS } from '../../constants.js';

const wallMat = new THREE.MeshStandardMaterial({ color: '#c78d6b', roughness: 0.8 }); // warm brick/terracotta
const concreteMat = new THREE.MeshStandardMaterial({ color: COLORS.sidewalk, roughness: 0.72 });
const gymMat = new THREE.MeshStandardMaterial({ color: '#587399', roughness: 0.8 }); // blue gym accents
const roofMat = new THREE.MeshStandardMaterial({ color: '#3c3c40', roughness: 0.85 });
const glassMat = new THREE.MeshStandardMaterial({ color: '#a2c8db', roughness: 0.3, metalness: 0.1 });
const metalMat = new THREE.MeshStandardMaterial({ color: '#7a7a80', roughness: 0.4, metalness: 0.6 });
const swingSeatMat = new THREE.MeshStandardMaterial({ color: '#b91c1c', roughness: 0.6 });
const yellowSlideMat = new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.4 }); // bright yellow slide
const redFlagMat = new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.6 });
const whiteFlagMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.6 });
const clockFaceMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.2 });
const blackHandMat = new THREE.MeshStandardMaterial({ color: '#111111', roughness: 0.1 });

export default function EcoleMountPrevost() {
  // Positions the school on the western half of the somenosFields zone
  // Zone center is [0, 0, -118], size [140, 52]. We set school at [-32, 0, -118]
  return (
    <group name="ecole-mount-prevost-landmark" position={[-32, 0, -118]}>
      {/* Concrete Drop-off Plaza Base */}
      <mesh receiveShadow position={[0, 0.01, 4]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[60, 24]} />
        <meshStandardMaterial color="#b2a89c" roughness={0.85} />
      </mesh>

      {/* Yellow Bus Zone Line markings on the concrete */}
      <group position={[-10, 0.02, 10]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[36, 0.01, 0.2]} />
          <meshStandardMaterial color="#eab308" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0, -1.8]}>
          <boxGeometry args={[36, 0.01, 0.2]} />
          <meshStandardMaterial color="#eab308" roughness={0.9} />
        </mesh>
        {[-15, -10, -5, 0, 5, 10, 15].map((x) => (
          <mesh key={x} position={[x, 0, -0.9]} rotation={[0, Math.PI / 4, 0]}>
            <boxGeometry args={[0.15, 0.01, 2.2]} />
            <meshStandardMaterial color="#eab308" roughness={0.9} />
          </mesh>
        ))}
      </group>

      {/* Main Classroom Block */}
      <mesh castShadow receiveShadow position={[0, 2.5, 0]}>
        <boxGeometry args={[28, 5, 14]} />
        <primitive object={wallMat} attach="material" />
      </mesh>
      <mesh castShadow position={[0, 5.1, 0]}>
        <boxGeometry args={[28.4, 0.2, 14.4]} />
        <primitive object={roofMat} attach="material" />
      </mesh>

      {/* Gymnasium Wing */}
      <mesh castShadow receiveShadow position={[21, 3.8, -2]}>
        <boxGeometry args={[14, 7.6, 18]} />
        <primitive object={gymMat} attach="material" />
      </mesh>
      <mesh castShadow position={[21, 7.7, -2]}>
        <boxGeometry args={[14.4, 0.2, 18.4]} />
        <primitive object={roofMat} attach="material" />
      </mesh>

      {/* Wall Clock on Gymnasium Facade */}
      <group position={[21, 5.6, 7.02]}>
        {/* Clock Frame */}
        <mesh castShadow position={[0, 0, 0]}>
          <cylinderGeometry args={[0.72, 0.72, 0.16, 12]} />
          <primitive object={metalMat} attach="material" />
        </mesh>
        {/* Clock Face */}
        <mesh position={[0, 0, 0.09]}>
          <cylinderGeometry args={[0.62, 0.62, 0.02, 12]} />
          <primitive object={clockFaceMat} attach="material" />
        </mesh>
        {/* Clock Hands */}
        <mesh position={[0, 0.2, 0.11]}>
          <boxGeometry args={[0.08, 0.38, 0.02]} />
          <primitive object={blackHandMat} attach="material" />
        </mesh>
        <mesh position={[0.18, 0, 0.11]} rotation={[0, 0, -Math.PI / 3]}>
          <boxGeometry args={[0.08, 0.3, 0.02]} />
          <primitive object={blackHandMat} attach="material" />
        </mesh>
      </group>

      {/* School Flagpole */}
      <group position={[-18, 0, 9]}>
        {/* Foundation Base */}
        <mesh castShadow position={[0, 0.25, 0]}>
          <cylinderGeometry args={[0.35, 0.45, 0.5, 6]} />
          <primitive object={concreteMat} attach="material" />
        </mesh>
        {/* Tall pole */}
        <mesh castShadow position={[0, 4.25, 0]}>
          <cylinderGeometry args={[0.08, 0.12, 8, 6]} />
          <primitive object={metalMat} attach="material" />
        </mesh>
        <mesh castShadow position={[0, 8.28, 0]}>
          <sphereGeometry args={[0.16, 6, 6]} />
          <primitive object={metalMat} attach="material" />
        </mesh>
        {/* Flapping Canadian Flag (low-poly layout) */}
        <group position={[0.9, 7.2, 0]}>
          <mesh castShadow position={[-0.5, 0, 0]}>
            <boxGeometry args={[0.5, 0.9, 0.04]} />
            <primitive object={redFlagMat} attach="material" />
          </mesh>
          <mesh castShadow position={[0, 0, 0]}>
            <boxGeometry args={[0.5, 0.9, 0.04]} />
            <primitive object={whiteFlagMat} attach="material" />
          </mesh>
          {/* Stylized Red Maple Leaf center block */}
          <mesh castShadow position={[0, 0, 0.03]}>
            <boxGeometry args={[0.16, 0.16, 0.02]} />
            <primitive object={redFlagMat} attach="material" />
          </mesh>
          <mesh castShadow position={[0.5, 0, 0]}>
            <boxGeometry args={[0.5, 0.9, 0.04]} />
            <primitive object={redFlagMat} attach="material" />
          </mesh>
        </group>
      </group>

      {/* Entrance Overhang and Entrance Doors */}
      <mesh castShadow position={[-6, 1.8, 7.5]}>
        <boxGeometry args={[8, 3.6, 1]} />
        <primitive object={concreteMat} attach="material" />
      </mesh>
      <mesh castShadow position={[-6, 3.7, 8.2]}>
        <boxGeometry args={[8.4, 0.2, 2.4]} />
        <primitive object={gymMat} attach="material" />
      </mesh>
      {/* Pillars */}
      <mesh castShadow position={[-9.6, 1.8, 9.1]}>
        <cylinderGeometry args={[0.15, 0.15, 3.6, 6]} />
        <primitive object={metalMat} attach="material" />
      </mesh>
      <mesh castShadow position={[-2.4, 1.8, 9.1]}>
        <cylinderGeometry args={[0.15, 0.15, 3.6, 6]} />
        <primitive object={metalMat} attach="material" />
      </mesh>

      {/* Entrance Glass Doors */}
      <mesh castShadow position={[-6, 1.1, 7.02]}>
        <boxGeometry args={[3.2, 2.2, 0.08]} />
        <primitive object={glassMat} attach="material" />
      </mesh>

      {/* Classroom Windows (South Facade) */}
      {[-11, -8, -5, 2, 5, 8, 11].map((x) => (
        <group key={x} position={[x, 2.8, 7.02]}>
          <mesh castShadow>
            <boxGeometry args={[1.8, 1.5, 0.08]} />
            <primitive object={glassMat} attach="material" />
          </mesh>
          <mesh castShadow position={[0, -0.85, 0.04]}>
            <boxGeometry args={[2.0, 0.16, 0.08]} />
            <primitive object={concreteMat} attach="material" />
          </mesh>
        </group>
      ))}

      {/* Bike Racks */}
      <group position={[-16, 0, 9]}>
        {[-1.5, -0.75, 0, 0.75, 1.5].map((x) => (
          <mesh key={x} castShadow position={[x, 0.4, 0]}>
            <torusGeometry args={[0.4, 0.05, 6, 12, Math.PI]} />
            <primitive object={metalMat} attach="material" />
          </mesh>
        ))}
      </group>

      {/* Playground Area: Swing Set & Slide */}
      <group name="playground-area" position={[-32, 0, 4]}>
        {/* Swing Set Support Frame */}
        <mesh castShadow position={[-4, 1.8, 0]} rotation={[0, 0, 0.2]}>
          <cylinderGeometry args={[0.08, 0.08, 3.8, 6]} />
          <primitive object={metalMat} attach="material" />
        </mesh>
        <mesh castShadow position={[4, 1.8, 0]} rotation={[0, 0, -0.2]}>
          <cylinderGeometry args={[0.08, 0.08, 3.8, 6]} />
          <primitive object={metalMat} attach="material" />
        </mesh>
        <mesh castShadow position={[0, 3.6, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.08, 0.08, 8.2, 6]} />
          <primitive object={metalMat} attach="material" />
        </mesh>

        {/* Swings */}
        {[-2, 2].map((sx) => (
          <group key={sx} position={[sx, 0, 0]}>
            {/* Chains */}
            <mesh castShadow position={[-0.4, 2.0, 0]}>
              <cylinderGeometry args={[0.015, 0.015, 3.2, 4]} />
              <primitive object={metalMat} attach="material" />
            </mesh>
            <mesh castShadow position={[0.4, 2.0, 0]}>
              <cylinderGeometry args={[0.015, 0.015, 3.2, 4]} />
              <primitive object={metalMat} attach="material" />
            </mesh>
            {/* Seats */}
            <mesh castShadow position={[0, 0.4, 0]}>
              <boxGeometry args={[0.9, 0.04, 0.32]} />
              <primitive object={swingSeatMat} attach="material" />
            </mesh>
          </group>
        ))}

        {/* Playground Slide */}
        <group name="yellow-slide" position={[8, 0, -1]}>
          {/* Ladder Support Posts */}
          <mesh castShadow position={[-1.2, 0.9, 0]}>
            <cylinderGeometry args={[0.05, 0.05, 1.8, 4]} />
            <primitive object={metalMat} attach="material" />
          </mesh>
          <mesh castShadow position={[-1.2, 0.9, 0.6]}>
            <cylinderGeometry args={[0.05, 0.05, 1.8, 4]} />
            <primitive object={metalMat} attach="material" />
          </mesh>
          {/* Ladder Steps */}
          {[0.3, 0.6, 0.9, 1.2, 1.5].map((yStep) => (
            <mesh key={yStep} castShadow position={[-1.2, yStep, 0.3]}>
              <boxGeometry args={[0.06, 0.04, 0.6]} />
              <primitive object={metalMat} attach="material" />
            </mesh>
          ))}
          {/* Slide High Platform */}
          <mesh castShadow position={[-0.8, 1.76, 0.3]}>
            <boxGeometry args={[0.8, 0.06, 0.72]} />
            <primitive object={concreteMat} attach="material" />
          </mesh>
          {/* Chute Slide ramp (rotated sloped box) */}
          <mesh castShadow position={[1.0, 0.9, 0.3]} rotation={[0, 0, -0.6]}>
            <boxGeometry args={[2.8, 0.1, 0.62]} />
            <primitive object={yellowSlideMat} attach="material" />
          </mesh>
          {/* Slide side rails */}
          <mesh castShadow position={[1.0, 1.0, 0.0]} rotation={[0, 0, -0.6]}>
            <boxGeometry args={[2.8, 0.24, 0.05]} />
            <primitive object={yellowSlideMat} attach="material" />
          </mesh>
          <mesh castShadow position={[1.0, 1.0, 0.6]} rotation={[0, 0, -0.6]}>
            <boxGeometry args={[2.8, 0.24, 0.05]} />
            <primitive object={yellowSlideMat} attach="material" />
          </mesh>
        </group>
      </group>
    </group>
  );
}

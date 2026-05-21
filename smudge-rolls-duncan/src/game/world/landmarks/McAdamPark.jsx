import * as THREE from 'three';
import { COLORS } from '../../constants.js';

const timberMat = new THREE.MeshStandardMaterial({ color: '#8c5e3c', roughness: 0.85 }); // rustic dark wood
const plankMat = new THREE.MeshStandardMaterial({ color: '#a0704c', roughness: 0.8 }); // lighter plank color
const metalMat = new THREE.MeshStandardMaterial({ color: '#4a4b4d', roughness: 0.5 });
const tubeRed = new THREE.MeshStandardMaterial({ color: '#ef4444', roughness: 0.6 });
const tubeOrange = new THREE.MeshStandardMaterial({ color: '#f97316', roughness: 0.6 });
const tubeYellow = new THREE.MeshStandardMaterial({ color: '#eab308', roughness: 0.6 });

export default function McAdamPark() {
  // Positions the McAdam Park & River Trails landmark
  // Zone center is [0, 0, 84], size [160, 28]
  return (
    <group name="mcadam-park-landmark" position={[0, 0, 84]}>
      {/* Timber Footbridge 1 (spanning a creek/transition at the western end) */}
      <group name="timber-footbridge-west" position={[-42, 0.05, 0]} rotation={[0, -0.1, 0]}>
        {/* Main Arch Planks */}
        <mesh castShadow receiveShadow position={[0, 0.28, 0]}>
          <boxGeometry args={[4.8, 0.12, 1.85]} />
          <primitive object={plankMat} attach="material" />
        </mesh>
        {/* Support Beams underneath */}
        <mesh castShadow position={[0, 0.1, -0.8]}>
          <boxGeometry args={[5.2, 0.24, 0.16]} />
          <primitive object={timberMat} attach="material" />
        </mesh>
        <mesh castShadow position={[0, 0.1, 0.8]}>
          <boxGeometry args={[5.2, 0.24, 0.16]} />
          <primitive object={timberMat} attach="material" />
        </mesh>
        {/* Handrails (Left & Right) */}
        {[-0.9, 0.9].map((zSide) => (
          <group key={zSide} position={[0, 0, zSide]}>
            {/* Posts */}
            {[-2.0, -0.8, 0.8, 2.0].map((xPost) => (
              <mesh key={xPost} castShadow position={[xPost, 0.76, 0]}>
                <boxGeometry args={[0.1, 0.94, 0.1]} />
                <primitive object={timberMat} attach="material" />
              </mesh>
            ))}
            {/* Top Rail */}
            <mesh castShadow position={[0, 1.25, 0]}>
              <boxGeometry args={[5.0, 0.08, 0.12]} />
              <primitive object={timberMat} attach="material" />
            </mesh>
          </group>
        ))}
      </group>

      {/* Timber Footbridge 2 (Eastern end of the park) */}
      <group name="timber-footbridge-east" position={[38, 0.05, -2]} rotation={[0, 0.15, 0]}>
        <mesh castShadow receiveShadow position={[0, 0.28, 0]}>
          <boxGeometry args={[4.8, 0.12, 1.85]} />
          <primitive object={plankMat} attach="material" />
        </mesh>
        <mesh castShadow position={[0, 0.1, -0.8]}>
          <boxGeometry args={[5.2, 0.24, 0.16]} />
          <primitive object={timberMat} attach="material" />
        </mesh>
        <mesh castShadow position={[0, 0.1, 0.8]}>
          <boxGeometry args={[5.2, 0.24, 0.16]} />
          <primitive object={timberMat} attach="material" />
        </mesh>
        {[-0.9, 0.9].map((zSide) => (
          <group key={zSide} position={[0, 0, zSide]}>
            {[-2.0, -0.8, 0.8, 2.0].map((xPost) => (
              <mesh key={xPost} castShadow position={[xPost, 0.76, 0]}>
                <boxGeometry args={[0.1, 0.94, 0.1]} />
                <primitive object={timberMat} attach="material" />
              </mesh>
            ))}
            <mesh castShadow position={[0, 1.25, 0]}>
              <boxGeometry args={[5.0, 0.08, 0.12]} />
              <primitive object={timberMat} attach="material" />
            </mesh>
          </group>
        ))}
      </group>

      {/* Cedar Picnic Tables Picnic Area (Center-West) */}
      <group name="picnic-grove" position={[-14, 0, 2]}>
        {/* Picnic Table 1 */}
        <group position={[-5, 0, 0]}>
          <mesh castShadow receiveShadow position={[0, 0.72, 0]}>
            <boxGeometry args={[1.85, 0.06, 0.82]} />
            <primitive object={plankMat} attach="material" />
          </mesh>
          <mesh castShadow position={[0, 0.45, -0.62]}>
            <boxGeometry args={[1.85, 0.05, 0.25]} />
            <primitive object={plankMat} attach="material" />
          </mesh>
          <mesh castShadow position={[0, 0.45, 0.62]}>
            <boxGeometry args={[1.85, 0.05, 0.25]} />
            <primitive object={plankMat} attach="material" />
          </mesh>
          {/* Table Legs */}
          {[-0.7, 0.7].map((xLeg) => (
            <mesh key={xLeg} castShadow position={[xLeg, 0.36, 0]}>
              <boxGeometry args={[0.08, 0.72, 1.2]} />
              <primitive object={timberMat} attach="material" />
            </mesh>
          ))}
        </group>

        {/* Picnic Table 2 */}
        <group position={[5, 0, -3]} rotation={[0, 0.4, 0]}>
          <mesh castShadow receiveShadow position={[0, 0.72, 0]}>
            <boxGeometry args={[1.85, 0.06, 0.82]} />
            <primitive object={plankMat} attach="material" />
          </mesh>
          <mesh castShadow position={[0, 0.45, -0.62]}>
            <boxGeometry args={[1.85, 0.05, 0.25]} />
            <primitive object={plankMat} attach="material" />
          </mesh>
          <mesh castShadow position={[0, 0.45, 0.62]}>
            <boxGeometry args={[1.85, 0.05, 0.25]} />
            <primitive object={plankMat} attach="material" />
          </mesh>
          {[-0.7, 0.7].map((xLeg) => (
            <mesh key={xLeg} castShadow position={[xLeg, 0.36, 0]}>
              <boxGeometry args={[0.08, 0.72, 1.2]} />
              <primitive object={timberMat} attach="material" />
            </mesh>
          ))}
        </group>
      </group>

      {/* River Inner Tubes Rental Shack / Stack (Center-East) */}
      <group name="tubing-rental-stack" position={[16, 0, 1]}>
        {/* Tube Rack Structure */}
        <mesh castShadow position={[0, 1.2, 0]}>
          <boxGeometry args={[2.5, 2.4, 0.12]} />
          <primitive object={timberMat} attach="material" />
        </mesh>
        <mesh castShadow position={[-1.2, 1.2, 0.8]}>
          <boxGeometry args={[0.12, 2.4, 1.6]} />
          <primitive object={timberMat} attach="material" />
        </mesh>
        <mesh castShadow position={[1.2, 1.2, 0.8]}>
          <boxGeometry args={[0.12, 2.4, 1.6]} />
          <primitive object={timberMat} attach="material" />
        </mesh>
        <mesh castShadow position={[0, 2.38, 0.8]}>
          <boxGeometry args={[2.5, 0.08, 1.6]} />
          <primitive object={plankMat} attach="material" />
        </mesh>

        {/* Stacked Tubing Rings */}
        {/* Red Tubes Stack */}
        {[-0.7, 0.7].map((xPos, stackIdx) =>
          [0.12, 0.38, 0.64].map((yPos, tubeIdx) => {
            const material = tubeIdx % 3 === 0 ? tubeRed : tubeIdx % 3 === 1 ? tubeOrange : tubeYellow;
            return (
              <mesh
                key={`${stackIdx}_${tubeIdx}`}
                castShadow
                position={[xPos, yPos, 0.8]}
                rotation={[Math.PI / 2, 0, 0]}
              >
                <torusGeometry args={[0.38, 0.1, 8, 16]} />
                <primitive object={material} attach="material" />
              </mesh>
            );
          })
        )}
      </group>
    </group>
  );
}

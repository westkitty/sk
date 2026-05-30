import * as THREE from 'three';
import { COLORS } from '../../constants.js';

const asphaltMat = new THREE.MeshStandardMaterial({ color: COLORS.asphalt, roughness: 0.9 });
const brickMat = new THREE.MeshStandardMaterial({ color: '#9b4b36', roughness: 0.88 });
const cedarMat = new THREE.MeshStandardMaterial({ color: COLORS.cedar, roughness: 0.82 });
const concreteMat = new THREE.MeshStandardMaterial({ color: COLORS.sidewalk, roughness: 0.86 });
const darkMetalMat = new THREE.MeshStandardMaterial({ color: '#3c4044', roughness: 0.52, metalness: 0.25 });
const glassMat = new THREE.MeshStandardMaterial({ color: '#9ec7d8', roughness: 0.28, metalness: 0.08 });
const gravelMat = new THREE.MeshStandardMaterial({ color: '#b49b7a', roughness: 0.96 });
const lightMat = new THREE.MeshStandardMaterial({ color: '#fff3b0', emissive: '#fff0a6', emissiveIntensity: 0.7, roughness: 0.35 });
const muralMats = ['#f59e0b', '#38bdf8', '#ef4444', '#22c55e', '#a855f7'].map((color) => new THREE.MeshStandardMaterial({ color, roughness: 0.78 }));
const plantingMat = new THREE.MeshStandardMaterial({ color: '#52763f', roughness: 0.92 });
const waterMat = new THREE.MeshStandardMaterial({ color: '#4aa1b8', roughness: 0.32, metalness: 0.05, transparent: true, opacity: 0.78 });
const whiteMat = new THREE.MeshStandardMaterial({ color: '#f5f5ed', roughness: 0.76 });
const yellowMat = new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.72 });
const blueMat = new THREE.MeshStandardMaterial({ color: '#2563eb', roughness: 0.7 });
const redMat = new THREE.MeshStandardMaterial({ color: '#b91c1c', roughness: 0.72 });
const greenMat = new THREE.MeshStandardMaterial({ color: '#166534', roughness: 0.86 });
const logMat = new THREE.MeshStandardMaterial({ color: '#7b5133', roughness: 0.9 });
const barkMat = new THREE.MeshStandardMaterial({ color: '#5a3a25', roughness: 0.94 });
const railMat = new THREE.MeshStandardMaterial({ color: '#565a5f', roughness: 0.45, metalness: 0.35 });
const shadowMat = new THREE.MeshStandardMaterial({ color: '#262a2f', roughness: 0.95 });

export default function EnvironmentalDetails() {
  return (
    <group name="satellite-reference-environmental-detail-pass">
      <StationStreetPlacemaking />
      <StationTouristHubDetails />
      <SportsplexSatelliteDetails />
      <RiverAndForestEdges />
      <SomenosMarshHabitat />
    </group>
  );
}

function StationStreetPlacemaking() {
  return (
    <group name="station-street-placemaking-detail" position={[0, 0, -54]}>
      <BrickCrosswalk position={[-1, 0.055, 0]} rotation={[0, Math.PI / 2, 0]} width={12} />
      <BrickCrosswalk position={[25, 0.055, -26]} width={11} />
      <PavementMural position={[9, 0.062, 1.5]} />
      <NaturePlayAndWaterFeature position={[2, 0, 8]} />
      <PublicWashroom position={[-14, 0, 8.5]} />
      <CoveredStage position={[20, 0, 7]} />
      <FoodPod position={[30, 0, 5]} colorMat={redMat} />
      <FoodPod position={[36, 0, 2.5]} colorMat={blueMat} />
      <BulletinBoard position={[-21, 0, 7.5]} rotation={[0, 0.18, 0]} />
      <CoveredBikeParking position={[-26, 0, 3]} />
      <RainSwale position={[13, 0, -6]} />
      {[-30, -24, -18, -10, 14, 22, 31, 39].map((x, index) => (
        <StreetLight key={`station-light-${x}`} position={[x, 0, index % 2 === 0 ? -7.8 : 8.8]} />
      ))}
      {[-34, -29, -24, -19, 41, 46, 51].map((x) => (
        <Bollard key={`bollard-${x}`} position={[x, 0, -2.8]} />
      ))}
      {[-30, -28.7, -27.4, -26.1, 35, 36.3, 37.6, 38.9].map((x) => (
        <BikeStaple key={`bike-staple-${x}`} position={[x, 0, 0.5]} />
      ))}
      {[-8, 0, 8, 16, 28].map((x, index) => (
        <WastePair key={`waste-${x}`} position={[x, 0, index % 2 === 0 ? -8.8 : 9.5]} />
      ))}
    </group>
  );
}

function StationTouristHubDetails() {
  return (
    <group name="train-station-tourist-hub-detail" position={[-42, 0, -57]}>
      <PlatformArch position={[0, 0, -17]} />
      <TotemTourMapStand position={[-12, 0, -15.8]} rotation={[0, 0.35, 0]} />
      <TotemTourMapStand position={[-7.5, 0, 17.2]} rotation={[0, -0.4, 0]} />
      <TouristInfoKiosk position={[10.5, 0, 16.5]} rotation={[0, -0.28, 0]} />
      {[-12, -7, 7, 13].map((x, index) => (
        <SuitcaseStack key={`suitcase-${x}`} position={[x, 0, -14.8 - (index % 2) * 1.3]} />
      ))}
      {[-18, -8, 4, 16].map((x) => (
        <PlatformLantern key={`lantern-${x}`} position={[x, 0, -15.2]} />
      ))}
      {[-20, 20].map((z, index) => (
        <RailwaySign key={`rail-sign-${z}`} position={[25.8, 0, z]} rotation={[0, index === 0 ? -0.2 : 0.2, 0]} />
      ))}
      <GardenPath position={[-12, 0.04, 23]} rotation={[0, 0.45, 0]} length={18} />
      <GardenPath position={[10, 0.04, 21]} rotation={[0, -0.35, 0]} length={18} />
    </group>
  );
}

function SportsplexSatelliteDetails() {
  return (
    <group name="sportsplex-satellite-fill-detail" position={[114, 0, -25]}>
      <ParkingStallLot position={[-38, 0.025, 22]} cols={7} rows={3} />
      <ParkingStallLot position={[38, 0.025, 22]} cols={7} rows={3} />
      <LacrosseBox position={[38, 0, -12]} />
      <FitnessPath position={[0, 0.04, 0]} />
      <PlaygroundPocket position={[-34, 0, -19]} />
      {[
        [-30, -18], [30, -18], [-30, 18], [30, 18], [45, 4], [-45, 4]
      ].map(([x, z]) => (
        <FieldLight key={`field-light-${x}-${z}`} position={[x, 0, z]} />
      ))}
      {[-18, -8, 8, 18].map((x) => (
        <OutdoorFitnessStation key={`fitness-${x}`} position={[x, 0, 23]} />
      ))}
    </group>
  );
}

function RiverAndForestEdges() {
  return (
    <group name="river-forest-discovery-edge-detail">
      <group name="mcadam-riverbank-detail" position={[0, 0, 84]}>
        {[-70, -54, -28, -3, 24, 56, 72].map((x, index) => (
          <DriftLog key={`drift-log-${x}`} position={[x, 0.18, 13 + (index % 3) * 2]} rotation={[0, index * 0.43, 0]} />
        ))}
        {[-62, -34, 0, 34, 62].map((x) => (
          <TrailSign key={`river-sign-${x}`} position={[x, 0, -8.5]} />
        ))}
        <DogParkGate position={[-78, 0, 6]} />
        <GravelTrailSpur position={[52, 0.045, -6]} rotation={[0, -0.28, 0]} />
      </group>
      <group name="forest-discovery-side-diorama" position={[150, 0, 36]}>
        <MiniRailLoop />
        <LogDeck position={[0, 0, -11]} />
        <ForestryMachineSilhouette position={[10, 0, 8]} />
        <TrailheadBoard position={[-10, 0, 7]} />
      </group>
    </group>
  );
}

function SomenosMarshHabitat() {
  return (
    <group name="somenos-marsh-habitat-detail" position={[122, 0, -128]}>
      <Boardwalk position={[-18, -0.45, 2]} rotation={[0, 0.22, 0]} length={28} />
      <Boardwalk position={[14, -0.65, -16]} rotation={[0, -0.5, 0]} length={20} />
      {[
        [-24, -8], [-18, 12], [-4, -18], [8, 16], [22, -4], [28, 14]
      ].map(([x, z]) => (
        <ReedPatch key={`reed-${x}-${z}`} position={[x, -0.85, z]} />
      ))}
      {[
        [-8, 0], [12, 8], [24, -14]
      ].map(([x, z]) => (
        <MarshBird key={`marsh-bird-${x}-${z}`} position={[x, -0.42, z]} />
      ))}
      <ObservationBlind position={[-30, -0.35, 18]} rotation={[0, 0.55, 0]} />
    </group>
  );
}

function BrickCrosswalk({ position, rotation = [0, 0, 0], width }) {
  const bricks = [];
  for (let i = -Math.floor(width / 2); i <= Math.floor(width / 2); i += 1) bricks.push(i);
  return (
    <group position={position} rotation={rotation}>
      {bricks.map((x) => (
        <mesh key={x} receiveShadow position={[x, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <boxGeometry args={[0.72, 0.22, 0.03]} />
          <primitive object={brickMat} attach="material" />
        </mesh>
      ))}
    </group>
  );
}

function PavementMural({ position }) {
  return (
    <group position={position}>
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh key={i} receiveShadow position={[(i - 2) * 1.4, 0, Math.sin(i) * 0.35]} rotation={[-Math.PI / 2, 0, i * 0.4]}>
          <boxGeometry args={[3.2, 0.52, 0.025]} />
          <primitive object={muralMats[i]} attach="material" />
        </mesh>
      ))}
    </group>
  );
}

function NaturePlayAndWaterFeature({ position }) {
  return (
    <group position={position}>
      <mesh receiveShadow position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[3.2, 18]} />
        <primitive object={gravelMat} attach="material" />
      </mesh>
      <mesh receiveShadow position={[0, 0.08, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.25, 18]} />
        <primitive object={waterMat} attach="material" />
      </mesh>
      {[-2.1, -0.9, 1.6, 2.4].map((x, index) => (
        <mesh key={x} castShadow position={[x, 0.28 + index * 0.04, index % 2 === 0 ? -1.8 : 1.8]}>
          <dodecahedronGeometry args={[0.48 + index * 0.08, 0]} />
          <primitive object={concreteMat} attach="material" />
        </mesh>
      ))}
    </group>
  );
}

function PublicWashroom({ position }) {
  return (
    <group position={position}>
      <mesh castShadow receiveShadow position={[0, 1.2, 0]}>
        <boxGeometry args={[4.8, 2.4, 3.2]} />
        <primitive object={concreteMat} attach="material" />
      </mesh>
      <mesh castShadow position={[0, 2.48, 0]}>
        <boxGeometry args={[5.1, 0.18, 3.5]} />
        <primitive object={greenMat} attach="material" />
      </mesh>
      <mesh castShadow position={[0, 1.1, -1.65]}>
        <boxGeometry args={[1.1, 2.0, 0.08]} />
        <primitive object={darkMetalMat} attach="material" />
      </mesh>
    </group>
  );
}

function CoveredStage({ position }) {
  return (
    <group position={position}>
      <mesh receiveShadow position={[0, 0.16, 0]}>
        <boxGeometry args={[7.2, 0.32, 4.2]} />
        <primitive object={cedarMat} attach="material" />
      </mesh>
      <mesh castShadow position={[0, 3.1, 0]}>
        <boxGeometry args={[7.8, 0.2, 4.8]} />
        <primitive object={greenMat} attach="material" />
      </mesh>
      {[-3.3, 3.3].map((x) => [-1.8, 1.8].map((z) => (
        <mesh key={`${x}-${z}`} castShadow position={[x, 1.55, z]}>
          <cylinderGeometry args={[0.08, 0.1, 3.1, 6]} />
          <primitive object={darkMetalMat} attach="material" />
        </mesh>
      )))}
      {[-2.2, 0, 2.2].map((x) => (
        <CafeTable key={`stage-table-${x}`} position={[x, 0.32, -0.4]} />
      ))}
    </group>
  );
}

function FoodPod({ position, colorMat }) {
  return (
    <group position={position}>
      <mesh castShadow receiveShadow position={[0, 1.05, 0]}>
        <boxGeometry args={[3.4, 2.1, 2.4]} />
        <primitive object={colorMat} attach="material" />
      </mesh>
      <mesh castShadow position={[0, 2.23, -0.15]}>
        <boxGeometry args={[3.7, 0.18, 2.75]} />
        <primitive object={whiteMat} attach="material" />
      </mesh>
      <mesh castShadow position={[0, 1.1, -1.25]}>
        <boxGeometry args={[2.1, 0.9, 0.1]} />
        <primitive object={glassMat} attach="material" />
      </mesh>
    </group>
  );
}

function BulletinBoard({ position, rotation }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow position={[0, 1.2, 0]}>
        <boxGeometry args={[2.8, 1.7, 0.16]} />
        <primitive object={cedarMat} attach="material" />
      </mesh>
      <mesh position={[0, 1.22, -0.1]}>
        <boxGeometry args={[2.45, 1.32, 0.04]} />
        <primitive object={yellowMat} attach="material" />
      </mesh>
      {[-1.15, 1.15].map((x) => (
        <mesh key={x} castShadow position={[x, 0.45, 0]}>
          <boxGeometry args={[0.12, 0.9, 0.12]} />
          <primitive object={cedarMat} attach="material" />
        </mesh>
      ))}
    </group>
  );
}

function CoveredBikeParking({ position }) {
  return (
    <group position={position}>
      <mesh castShadow position={[0, 1.55, 0]}>
        <boxGeometry args={[5.2, 0.16, 2.2]} />
        <primitive object={greenMat} attach="material" />
      </mesh>
      {[-2.3, 2.3].map((x) => [-0.8, 0.8].map((z) => (
        <mesh key={`${x}-${z}`} castShadow position={[x, 0.78, z]}>
          <cylinderGeometry args={[0.05, 0.05, 1.55, 5]} />
          <primitive object={darkMetalMat} attach="material" />
        </mesh>
      )))}
      {[-1.8, -0.9, 0, 0.9, 1.8].map((x) => (
        <BikeStaple key={`covered-bike-${x}`} position={[x, 0, -0.2]} />
      ))}
    </group>
  );
}

function RainSwale({ position }) {
  return (
    <group position={position}>
      <mesh receiveShadow position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <boxGeometry args={[15, 2.4, 0.04]} />
        <primitive object={plantingMat} attach="material" />
      </mesh>
      {[-6, -2, 2, 6].map((x) => (
        <SmallStreetTree key={`swale-tree-${x}`} position={[x, 0, 0]} />
      ))}
    </group>
  );
}

function SmallStreetTree({ position }) {
  return (
    <group position={position}>
      <mesh castShadow position={[0, 0.75, 0]}>
        <cylinderGeometry args={[0.09, 0.12, 1.5, 6]} />
        <primitive object={barkMat} attach="material" />
      </mesh>
      <mesh castShadow position={[0, 1.78, 0]}>
        <sphereGeometry args={[0.62, 8, 6]} />
        <primitive object={plantingMat} attach="material" />
      </mesh>
    </group>
  );
}

function StreetLight({ position }) {
  return (
    <group position={position}>
      <mesh castShadow position={[0, 1.9, 0]}>
        <cylinderGeometry args={[0.05, 0.07, 3.8, 6]} />
        <primitive object={darkMetalMat} attach="material" />
      </mesh>
      <mesh castShadow position={[0.38, 3.72, 0]}>
        <boxGeometry args={[0.85, 0.08, 0.08]} />
        <primitive object={darkMetalMat} attach="material" />
      </mesh>
      <mesh castShadow position={[0.82, 3.62, 0]}>
        <sphereGeometry args={[0.18, 8, 6]} />
        <primitive object={lightMat} attach="material" />
      </mesh>
    </group>
  );
}

function Bollard({ position }) {
  return (
    <mesh castShadow position={[position[0], 0.38, position[2]]}>
      <cylinderGeometry args={[0.13, 0.15, 0.76, 8]} />
      <primitive object={darkMetalMat} attach="material" />
    </mesh>
  );
}

function BikeStaple({ position }) {
  return (
    <group position={position}>
      <mesh castShadow position={[0, 0.48, 0]} rotation={[0, 0, Math.PI]}>
        <torusGeometry args={[0.32, 0.045, 6, 12, Math.PI]} />
        <primitive object={darkMetalMat} attach="material" />
      </mesh>
    </group>
  );
}

function WastePair({ position }) {
  return (
    <group position={position}>
      <mesh castShadow position={[-0.28, 0.42, 0]}>
        <boxGeometry args={[0.42, 0.84, 0.42]} />
        <primitive object={blueMat} attach="material" />
      </mesh>
      <mesh castShadow position={[0.28, 0.42, 0]}>
        <boxGeometry args={[0.42, 0.84, 0.42]} />
        <primitive object={greenMat} attach="material" />
      </mesh>
    </group>
  );
}

function CafeTable({ position }) {
  return (
    <group position={position}>
      <mesh castShadow position={[0, 0.45, 0]}>
        <cylinderGeometry args={[0.45, 0.45, 0.06, 12]} />
        <primitive object={whiteMat} attach="material" />
      </mesh>
      <mesh castShadow position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.44, 6]} />
        <primitive object={darkMetalMat} attach="material" />
      </mesh>
    </group>
  );
}

function PlatformArch({ position }) {
  return (
    <group position={position}>
      {[-2.1, 2.1].map((x) => (
        <mesh key={x} castShadow position={[x, 1.7, 0]}>
          <cylinderGeometry args={[0.12, 0.14, 3.4, 6]} />
          <primitive object={cedarMat} attach="material" />
        </mesh>
      ))}
      <mesh castShadow position={[0, 3.4, 0]}>
        <boxGeometry args={[4.6, 0.24, 0.36]} />
        <primitive object={cedarMat} attach="material" />
      </mesh>
      <mesh castShadow position={[0, 3.0, -0.04]}>
        <boxGeometry args={[2.6, 0.5, 0.1]} />
        <primitive object={whiteMat} attach="material" />
      </mesh>
    </group>
  );
}

function TotemTourMapStand({ position, rotation }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow position={[0, 0.7, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 1.4, 5]} />
        <primitive object={darkMetalMat} attach="material" />
      </mesh>
      <mesh castShadow position={[0, 1.48, 0]} rotation={[0.45, 0, 0]}>
        <boxGeometry args={[1.5, 1.0, 0.08]} />
        <primitive object={whiteMat} attach="material" />
      </mesh>
      <mesh position={[0, 1.49, -0.06]} rotation={[0.45, 0, 0]}>
        <boxGeometry args={[1.25, 0.08, 0.04]} />
        <primitive object={yellowMat} attach="material" />
      </mesh>
    </group>
  );
}

function TouristInfoKiosk({ position, rotation }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow receiveShadow position={[0, 1, 0]}>
        <boxGeometry args={[2.2, 2.0, 1.4]} />
        <primitive object={cedarMat} attach="material" />
      </mesh>
      <mesh castShadow position={[0, 2.15, 0]}>
        <boxGeometry args={[2.5, 0.2, 1.7]} />
        <primitive object={greenMat} attach="material" />
      </mesh>
      <mesh position={[0, 1.18, -0.72]}>
        <boxGeometry args={[1.45, 1.05, 0.05]} />
        <primitive object={glassMat} attach="material" />
      </mesh>
    </group>
  );
}

function SuitcaseStack({ position }) {
  return (
    <group position={position}>
      <mesh castShadow position={[0, 0.22, 0]}>
        <boxGeometry args={[0.9, 0.44, 0.58]} />
        <primitive object={redMat} attach="material" />
      </mesh>
      <mesh castShadow position={[0.2, 0.58, 0.08]} rotation={[0, 0.2, 0]}>
        <boxGeometry args={[0.75, 0.32, 0.48]} />
        <primitive object={blueMat} attach="material" />
      </mesh>
    </group>
  );
}

function PlatformLantern({ position }) {
  return (
    <group position={position}>
      <mesh castShadow position={[0, 0.75, 0]}>
        <cylinderGeometry args={[0.04, 0.05, 1.5, 5]} />
        <primitive object={darkMetalMat} attach="material" />
      </mesh>
      <mesh castShadow position={[0, 1.45, 0]}>
        <boxGeometry args={[0.35, 0.35, 0.35]} />
        <primitive object={lightMat} attach="material" />
      </mesh>
    </group>
  );
}

function RailwaySign({ position, rotation }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow position={[0, 0.85, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 1.7, 5]} />
        <primitive object={darkMetalMat} attach="material" />
      </mesh>
      <mesh castShadow position={[0, 1.75, 0]}>
        <boxGeometry args={[1.6, 0.72, 0.08]} />
        <primitive object={whiteMat} attach="material" />
      </mesh>
      <mesh position={[0, 1.75, -0.06]}>
        <boxGeometry args={[1.15, 0.12, 0.04]} />
        <primitive object={darkMetalMat} attach="material" />
      </mesh>
    </group>
  );
}

function GardenPath({ position, rotation, length }) {
  return (
    <mesh receiveShadow position={position} rotation={[-Math.PI / 2, 0, rotation[1]]}>
      <boxGeometry args={[2.0, length, 0.04]} />
      <primitive object={gravelMat} attach="material" />
    </mesh>
  );
}

function ParkingStallLot({ position, cols, rows }) {
  const stalls = [];
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) stalls.push([col, row]);
  }
  return (
    <group position={position}>
      <mesh receiveShadow position={[0, 0, 0]}>
        <boxGeometry args={[cols * 2.2 + 2, 0.04, rows * 3 + 2]} />
        <primitive object={asphaltMat} attach="material" />
      </mesh>
      {stalls.map(([col, row]) => (
        <mesh key={`${col}-${row}`} position={[(col - (cols - 1) / 2) * 2.2, 0.04, (row - (rows - 1) / 2) * 3]} receiveShadow>
          <boxGeometry args={[0.08, 0.02, 2.4]} />
          <primitive object={whiteMat} attach="material" />
        </mesh>
      ))}
    </group>
  );
}

function LacrosseBox({ position }) {
  return (
    <group position={position}>
      <mesh receiveShadow position={[0, 0.02, 0]}>
        <boxGeometry args={[14, 0.04, 8]} />
        <primitive object={concreteMat} attach="material" />
      </mesh>
      {[-7, 7].map((x) => (
        <mesh key={`box-wall-x-${x}`} castShadow position={[x, 0.45, 0]}>
          <boxGeometry args={[0.18, 0.9, 8.2]} />
          <primitive object={whiteMat} attach="material" />
        </mesh>
      ))}
      {[-4, 4].map((z) => (
        <mesh key={`box-wall-z-${z}`} castShadow position={[0, 0.45, z]}>
          <boxGeometry args={[14.2, 0.9, 0.18]} />
          <primitive object={whiteMat} attach="material" />
        </mesh>
      ))}
    </group>
  );
}

function FitnessPath({ position }) {
  return (
    <group position={position}>
      {[0, 1, 2, 3].map((i) => (
        <mesh key={`path-segment-${i}`} receiveShadow position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, i * Math.PI / 4]}>
          <torusGeometry args={[25 + i * 0.35, 0.08, 4, 64]} />
          <primitive object={gravelMat} attach="material" />
        </mesh>
      ))}
    </group>
  );
}

function FieldLight({ position }) {
  return (
    <group position={position}>
      <mesh castShadow position={[0, 3, 0]}>
        <cylinderGeometry args={[0.08, 0.12, 6, 6]} />
        <primitive object={darkMetalMat} attach="material" />
      </mesh>
      <mesh castShadow position={[0, 6.1, 0]}>
        <boxGeometry args={[1.1, 0.42, 0.28]} />
        <primitive object={lightMat} attach="material" />
      </mesh>
    </group>
  );
}

function OutdoorFitnessStation({ position }) {
  return (
    <group position={position}>
      <mesh castShadow position={[0, 0.4, 0]}>
        <boxGeometry args={[1.8, 0.12, 0.42]} />
        <primitive object={cedarMat} attach="material" />
      </mesh>
      {[-0.75, 0.75].map((x) => (
        <mesh key={x} castShadow position={[x, 0.8, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 1.6, 5]} />
          <primitive object={darkMetalMat} attach="material" />
        </mesh>
      ))}
    </group>
  );
}

function PlaygroundPocket({ position }) {
  return (
    <group position={position}>
      <mesh receiveShadow position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[4.2, 16]} />
        <primitive object={gravelMat} attach="material" />
      </mesh>
      <mesh castShadow position={[0, 0.85, 0]}>
        <boxGeometry args={[2.5, 0.18, 0.52]} />
        <primitive object={yellowMat} attach="material" />
      </mesh>
      <mesh castShadow position={[1.5, 0.6, -1.2]} rotation={[0, 0, -0.55]}>
        <boxGeometry args={[2.6, 0.16, 0.56]} />
        <primitive object={blueMat} attach="material" />
      </mesh>
    </group>
  );
}

function DriftLog({ position, rotation }) {
  return (
    <mesh castShadow position={position} rotation={[Math.PI / 2, rotation[1], 0]}>
      <cylinderGeometry args={[0.28, 0.36, 3.5, 7]} />
      <primitive object={logMat} attach="material" />
    </mesh>
  );
}

function TrailSign({ position }) {
  return (
    <group position={position}>
      <mesh castShadow position={[0, 0.85, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 1.7, 5]} />
        <primitive object={cedarMat} attach="material" />
      </mesh>
      <mesh castShadow position={[0, 1.72, 0]}>
        <boxGeometry args={[1.3, 0.62, 0.1]} />
        <primitive object={greenMat} attach="material" />
      </mesh>
    </group>
  );
}

function DogParkGate({ position }) {
  return (
    <group position={position}>
      {[-1.3, 1.3].map((x) => (
        <mesh key={x} castShadow position={[x, 0.85, 0]}>
          <cylinderGeometry args={[0.08, 0.1, 1.7, 5]} />
          <primitive object={cedarMat} attach="material" />
        </mesh>
      ))}
      <mesh castShadow position={[0, 1.35, 0]}>
        <boxGeometry args={[2.7, 0.12, 0.14]} />
        <primitive object={cedarMat} attach="material" />
      </mesh>
      <mesh castShadow position={[0, 0.66, 0]}>
        <boxGeometry args={[2.2, 0.08, 0.12]} />
        <primitive object={cedarMat} attach="material" />
      </mesh>
    </group>
  );
}

function GravelTrailSpur({ position, rotation }) {
  return (
    <mesh receiveShadow position={position} rotation={[-Math.PI / 2, 0, rotation[1]]}>
      <boxGeometry args={[5.5, 24, 0.04]} />
      <primitive object={gravelMat} attach="material" />
    </mesh>
  );
}

function MiniRailLoop() {
  return (
    <group name="mini-rail-loop">
      <mesh receiveShadow position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[12, 0.11, 4, 72]} />
        <primitive object={railMat} attach="material" />
      </mesh>
      <mesh receiveShadow position={[0, 0.045, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 2]}>
        <torusGeometry args={[12, 0.11, 4, 72]} />
        <primitive object={railMat} attach="material" />
      </mesh>
      <MiniTrain position={[0, 0.38, -12]} />
    </group>
  );
}

function MiniTrain({ position }) {
  return (
    <group position={position}>
      <mesh castShadow position={[0, 0.4, 0]}>
        <boxGeometry args={[2.6, 0.8, 1.2]} />
        <primitive object={redMat} attach="material" />
      </mesh>
      <mesh castShadow position={[1.7, 0.32, 0]}>
        <boxGeometry args={[1.3, 0.64, 1.0]} />
        <primitive object={blueMat} attach="material" />
      </mesh>
      {[-0.85, 0.85, 1.45, 2.0].map((x) => (
        <mesh key={x} castShadow position={[x, -0.05, 0.55]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.22, 0.22, 0.12, 8]} />
          <primitive object={shadowMat} attach="material" />
        </mesh>
      ))}
    </group>
  );
}

function LogDeck({ position }) {
  return (
    <group position={position}>
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh key={i} castShadow position={[0, 0.28 + i * 0.3, (i - 2) * 0.48]} rotation={[Math.PI / 2, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.22, 0.26, 7.4, 7]} />
          <primitive object={logMat} attach="material" />
        </mesh>
      ))}
    </group>
  );
}

function ForestryMachineSilhouette({ position }) {
  return (
    <group position={position}>
      <mesh castShadow position={[0, 0.55, 0]}>
        <boxGeometry args={[2.7, 1.1, 1.4]} />
        <primitive object={yellowMat} attach="material" />
      </mesh>
      <mesh castShadow position={[1.9, 1.1, 0]} rotation={[0, 0, 0.55]}>
        <boxGeometry args={[3.2, 0.22, 0.28]} />
        <primitive object={darkMetalMat} attach="material" />
      </mesh>
      {[-0.9, 0.9].map((x) => (
        <mesh key={x} castShadow position={[x, -0.04, 0.58]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.42, 0.42, 0.18, 10]} />
          <primitive object={shadowMat} attach="material" />
        </mesh>
      ))}
    </group>
  );
}

function TrailheadBoard({ position }) {
  return (
    <group position={position}>
      <mesh castShadow position={[0, 1.5, 0]}>
        <boxGeometry args={[3.2, 2.0, 0.16]} />
        <primitive object={cedarMat} attach="material" />
      </mesh>
      <mesh position={[0, 1.5, -0.1]}>
        <boxGeometry args={[2.75, 1.55, 0.04]} />
        <primitive object={greenMat} attach="material" />
      </mesh>
      {[-1.35, 1.35].map((x) => (
        <mesh key={x} castShadow position={[x, 0.55, 0]}>
          <boxGeometry args={[0.12, 1.1, 0.12]} />
          <primitive object={cedarMat} attach="material" />
        </mesh>
      ))}
    </group>
  );
}

function Boardwalk({ position, rotation, length }) {
  const planks = [];
  for (let i = -Math.floor(length / 2); i <= Math.floor(length / 2); i += 1.2) planks.push(i);
  return (
    <group position={position} rotation={rotation}>
      {planks.map((x) => (
        <mesh key={x} castShadow receiveShadow position={[x, 0.1, 0]}>
          <boxGeometry args={[0.9, 0.12, 2.2]} />
          <primitive object={cedarMat} attach="material" />
        </mesh>
      ))}
      {[-1.1, 1.1].map((z) => (
        <mesh key={z} castShadow position={[0, 0.48, z]}>
          <boxGeometry args={[length + 1, 0.1, 0.12]} />
          <primitive object={logMat} attach="material" />
        </mesh>
      ))}
    </group>
  );
}

function ReedPatch({ position }) {
  return (
    <group position={position}>
      {[-0.7, -0.25, 0.2, 0.55, 0.85].map((x, index) => (
        <mesh key={x} castShadow position={[x, 0.52 + index * 0.05, Math.sin(index) * 0.42]}>
          <cylinderGeometry args={[0.035, 0.055, 1.15 + index * 0.14, 5]} />
          <primitive object={plantingMat} attach="material" />
        </mesh>
      ))}
    </group>
  );
}

function MarshBird({ position }) {
  return (
    <group position={position}>
      <mesh castShadow position={[0, 0.42, 0]}>
        <sphereGeometry args={[0.24, 8, 6]} />
        <primitive object={whiteMat} attach="material" />
      </mesh>
      <mesh castShadow position={[0.35, 0.5, 0]}>
        <sphereGeometry args={[0.14, 8, 6]} />
        <primitive object={whiteMat} attach="material" />
      </mesh>
      <mesh castShadow position={[-0.2, 0.22, 0.14]} rotation={[0, 0, 0.22]}>
        <boxGeometry args={[0.06, 0.48, 0.06]} />
        <primitive object={darkMetalMat} attach="material" />
      </mesh>
      <mesh castShadow position={[0.12, 0.22, -0.12]} rotation={[0, 0, -0.22]}>
        <boxGeometry args={[0.06, 0.48, 0.06]} />
        <primitive object={darkMetalMat} attach="material" />
      </mesh>
    </group>
  );
}

function ObservationBlind({ position, rotation }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow receiveShadow position={[0, 1.1, 0]}>
        <boxGeometry args={[3.2, 2.2, 1.5]} />
        <primitive object={cedarMat} attach="material" />
      </mesh>
      <mesh castShadow position={[0, 2.3, 0]}>
        <boxGeometry args={[3.5, 0.22, 1.8]} />
        <primitive object={greenMat} attach="material" />
      </mesh>
      <mesh position={[0, 1.35, -0.78]}>
        <boxGeometry args={[2.4, 0.22, 0.08]} />
        <primitive object={shadowMat} attach="material" />
      </mesh>
    </group>
  );
}

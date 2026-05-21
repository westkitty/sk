import * as THREE from 'three';
import { COLORS } from '../constants.js';
import { ROADS, WORLD_BOUNDS } from './mapLayout.js';
import Townhouses from './landmarks/Townhouses.jsx';
import HockeyStick from './landmarks/HockeyStick.jsx';
import TrainStation from './landmarks/TrainStation.jsx';
import DuncanGarage from './landmarks/DuncanGarage.jsx';
import TotemPoles from './landmarks/TotemPoles.jsx';
import Trees from './landmarks/Trees.jsx';
import MountainBackdrop from './landmarks/MountainBackdrop.jsx';
import { makeTerrainTexture } from './proceduralTextures.js';

const roadMaterial = new THREE.MeshStandardMaterial({ color: COLORS.asphalt, roughness: 0.92, map: makeTerrainTexture('asphalt') });
const sidewalkMaterial = new THREE.MeshStandardMaterial({ color: COLORS.sidewalk, roughness: 0.86, map: makeTerrainTexture('sidewalk') });
const grassMaterial = new THREE.MeshStandardMaterial({ color: COLORS.grass, roughness: 0.98, map: makeTerrainTexture('grass') });
const dryGrassMaterial = new THREE.MeshStandardMaterial({ color: COLORS.dryGrass, roughness: 0.98, map: makeTerrainTexture('dryGrass') });
const lineMaterial = new THREE.MeshStandardMaterial({ color: '#e5dfc9', roughness: 0.7 });

export default function DuncanWorld() {
  return (
    <group name="duncan-north-cowichan-world">
      <Ground />
      <RoadNetwork />
      <Townhouses />
      <HockeyStick />
      <TrainStation />
      <DuncanGarage />
      <TotemPoles />
      <Trees />
      <MountainBackdrop />
    </group>
  );
}

function Ground() {
  const width = WORLD_BOUNDS.maxX - WORLD_BOUNDS.minX;
  const depth = WORLD_BOUNDS.maxZ - WORLD_BOUNDS.minZ;
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[(WORLD_BOUNDS.minX + WORLD_BOUNDS.maxX) / 2, -0.02, (WORLD_BOUNDS.minZ + WORLD_BOUNDS.maxZ) / 2]} receiveShadow material={grassMaterial}>
        <planeGeometry args={[width + 120, depth + 120, 1, 1]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[128, -0.015, -125]} receiveShadow material={dryGrassMaterial}>
        <circleGeometry args={[82, 24]} />
      </mesh>
    </group>
  );
}

function RoadNetwork() {
  return (
    <group name="compressed-road-network">
      {ROADS.map((road) => (
        <group key={road.id} position={[road.x, 0.01, road.z]} rotation={[0, road.rotation, 0]}>
          <mesh receiveShadow material={sidewalkMaterial} position={[-road.width * 0.72, 0.005, 0]}>
            <boxGeometry args={[2.8, 0.05, road.length + 4]} />
          </mesh>
          <mesh receiveShadow material={sidewalkMaterial} position={[road.width * 0.72, 0.005, 0]}>
            <boxGeometry args={[2.8, 0.05, road.length + 4]} />
          </mesh>
          <mesh receiveShadow material={roadMaterial}>
            <boxGeometry args={[road.width, 0.04, road.length]} />
          </mesh>
          <mesh receiveShadow material={lineMaterial} position={[0, 0.035, 0]}>
            <boxGeometry args={[0.18, 0.025, road.length * 0.84]} />
          </mesh>
        </group>
      ))}
      <ParkingLot position={[103, 0.02, -38]} size={[64, 44]} />
      <ParkingLot position={[-116, 0.02, 23]} size={[58, 28]} />
    </group>
  );
}

function ParkingLot({ position, size }) {
  const stripes = [];
  for (let i = -Math.floor(size[0] / 2) + 5; i < size[0] / 2; i += 6) stripes.push(i);
  return (
    <group position={position}>
      <mesh receiveShadow material={roadMaterial}>
        <boxGeometry args={[size[0], 0.035, size[1]]} />
      </mesh>
      {stripes.map((x) => (
        <mesh key={x} material={lineMaterial} position={[x, 0.035, 0]}>
          <boxGeometry args={[0.12, 0.02, size[1] * 0.72]} />
        </mesh>
      ))}
    </group>
  );
}

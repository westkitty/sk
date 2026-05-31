import * as THREE from 'three';
import { COLORS } from '../constants.js';
import { ROADS } from './mapLayout.js';
import Geography from './landmarks/Geography.jsx';
import Townhouses from './landmarks/Townhouses.jsx';
import CommunityCentre from './landmarks/CommunityCentre.jsx';
import DowntownBuildings from './landmarks/DowntownBuildings.jsx';
import FarmersMarket from './landmarks/FarmersMarket.jsx';
import TransitionCottages from './landmarks/TransitionCottages.jsx';
import HockeyStick from './landmarks/HockeyStick.jsx';
import TrainStation from './landmarks/TrainStation.jsx';
import DuncanGarage from './landmarks/DuncanGarage.jsx';
import TotemPoles from './landmarks/TotemPoles.jsx';
import Trees from './landmarks/Trees.jsx';
import EcoleMountPrevost from './landmarks/EcoleMountPrevost.jsx';
import EvansPark from './landmarks/EvansPark.jsx';
import DuncanSportsplex from './landmarks/DuncanSportsplex.jsx';
import McAdamPark from './landmarks/McAdamPark.jsx';
import RailwayPark from './landmarks/RailwayPark.jsx';
import EnvironmentalDetails from './landmarks/EnvironmentalDetails.jsx';
import { makeTerrainTexture } from './proceduralTextures.js';
import ApprovedMapPreview from './ApprovedMapPreview.jsx';
import { OSM_DUNCAN_LAYOUT } from './generated/osmDuncanLayout.js';
import OsmDebugLayer from './OsmDebugLayer.jsx';
import { StaticColliderVisualizer } from './StaticColliderVisualizer.jsx';

const roadMaterial = new THREE.MeshStandardMaterial({ color: COLORS.asphalt, roughness: 0.92, map: makeTerrainTexture('asphalt') });
const gravelMaterial = new THREE.MeshStandardMaterial({ color: '#caa582', roughness: 0.88, map: makeTerrainTexture('gravel') });
const sidewalkMaterial = new THREE.MeshStandardMaterial({ color: COLORS.sidewalk, roughness: 0.86, map: makeTerrainTexture('sidewalk') });
const lineMaterial = new THREE.MeshStandardMaterial({ color: '#e5dfc9', roughness: 0.7 });

export default function DuncanWorld({ showApprovedMapPreview = false, showOsmDebug = false, settings = {}, devMode = false }) {
  const activeSettings = {
    ...settings,
    showBuildings: settings.showBuildings ?? showOsmDebug
  };

  const showStaticDebug =
    devMode ||
    settings.showStaticColliders ||
    (typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('showStaticColliders') === '1');

  return (
    <group name="duncan-north-cowichan-world">
      {showApprovedMapPreview && <ApprovedMapPreview />}
      <Geography />
      <RoadNetwork />
      <Townhouses />
      <CommunityCentre />
      <DowntownBuildings />
      <FarmersMarket />
      <TransitionCottages />
      <HockeyStick />
      <TrainStation />
      <DuncanGarage />
      <TotemPoles />
      <Trees />
      <EcoleMountPrevost />
      <EvansPark />
      <DuncanSportsplex />
      <McAdamPark />
      <RailwayPark />
      <EnvironmentalDetails />
      <OsmDebugLayer layout={OSM_DUNCAN_LAYOUT} settings={activeSettings} />
      <StaticColliderVisualizer showDebug={showStaticDebug} />
    </group>
  );
}

function RoadNetwork() {
  return (
    <group name="compressed-road-network">
      {ROADS.map((road) => {
        const isGravel = road.isGravel === true;
        const currentMaterial = isGravel ? gravelMaterial : roadMaterial;
        return (
          <group key={road.id} position={[road.x, 0.01, road.z]} rotation={[0, road.rotation, 0]}>
            {/* Omit sidewalks and curbs if it is a gravel trail */}
            {!isGravel && (
              <>
                <mesh receiveShadow material={sidewalkMaterial} position={[-road.width * 0.72, 0.005, 0]}>
                  <boxGeometry args={[2.8, 0.05, road.length + 4]} />
                </mesh>
                <mesh receiveShadow material={sidewalkMaterial} position={[road.width * 0.72, 0.005, 0]}>
                  <boxGeometry args={[2.8, 0.05, road.length + 4]} />
                </mesh>
              </>
            )}
            <mesh receiveShadow material={currentMaterial}>
              <boxGeometry args={[road.width, 0.04, road.length]} />
            </mesh>
            {/* Omit double lines if it is a gravel trail */}
            {!isGravel && (
              <mesh receiveShadow material={lineMaterial} position={[0, 0.035, 0]}>
                <boxGeometry args={[0.18, 0.025, road.length * 0.84]} />
              </mesh>
            )}
          </group>
        );
      })}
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

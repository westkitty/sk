import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { COLORS } from '../../constants.js';

export const ITEM_DEFINITIONS = {
  garry_oak_leaf: { name: 'Garry oak leaf', tier: 1, meshKey: 'leaf', radius: 0.045, volume: 0.00034, color: '#7a9b42' },
  coffee_cup: { name: 'coffee cup', tier: 1, meshKey: 'cup', radius: 0.09, volume: 0.0026, color: '#f3efe2' },
  driveway_gravel: { name: 'driveway gravel', tier: 1, meshKey: 'stone', radius: 0.04, volume: 0.00025, color: '#7a7975' },
  toy_block: { name: 'small toy block', tier: 1, meshKey: 'toy', radius: 0.12, volume: 0.004, color: '#e27c4d' },
  pinecone: { name: 'pinecone', tier: 1, meshKey: 'pinecone', radius: 0.085, volume: 0.0021, color: '#6d4d35' },
  takeout_container: { name: 'takeout container', tier: 1, meshKey: 'takeout', radius: 0.17, volume: 0.012, color: '#f1e8d7' },
  tiny_road_cone: { name: 'tiny road cone', tier: 1, meshKey: 'trafficCone', radius: 0.13, volume: 0.006, color: '#ed6a28' },
  garden_pot: { name: 'garden pot', tier: 1, meshKey: 'gardenPot', radius: 0.18, volume: 0.012, color: '#a6603d' },
  produce_crate: { name: 'produce crate', tier: 1, meshKey: 'produceCrate', radius: 0.22, volume: 0.022, color: '#b8793e' },
  market_muffin: { name: 'market muffin', tier: 1, meshKey: 'muffin', radius: 0.11, volume: 0.0045, color: '#b7791f' },
  flower_bucket: { name: 'flower bucket', tier: 1, meshKey: 'flowerBucket', radius: 0.24, volume: 0.026, color: '#d946ef' },

  bicycle: { name: 'bicycle', tier: 2, meshKey: 'bicycle', radius: 0.55, volume: 0.22, color: '#345a68', collectRatio: 0.74 },
  market_tent: { name: 'market tent', tier: 2, meshKey: 'marketTent', radius: 1.18, volume: 1.8, color: '#d65b49', collectRatio: 0.77 },
  small_totem: { name: 'small abstract cedar totem', tier: 2, meshKey: 'totem', radius: 0.65, volume: 0.72, color: COLORS.cedar, collectRatio: 0.82 },
  street_lamp: { name: 'street lamp', tier: 2, meshKey: 'streetLamp', radius: 0.65, volume: 0.62, color: '#4e5358', collectRatio: 0.8 },
  bench: { name: 'bench', tier: 2, meshKey: 'bench', radius: 0.75, volume: 0.48, color: '#8c5e3c', collectRatio: 0.8 },
  trash_bin: { name: 'trash bin', tier: 2, meshKey: 'trashBin', radius: 0.45, volume: 0.3, color: '#3c6b4d', collectRatio: 0.86 },
  patio_chair: { name: 'patio chair', tier: 2, meshKey: 'chair', radius: 0.46, volume: 0.2, color: '#b7c5cd', collectRatio: 0.86 },
  road_sign: { name: 'road sign', tier: 2, meshKey: 'roadSign', radius: 0.52, volume: 0.34, color: '#d9c75d', collectRatio: 0.82 },

  parked_car: { name: 'parked car', tier: 3, meshKey: 'car', radius: 1.65, volume: 5.6, color: '#527fa4', collectRatio: 0.78 },
  townhouse_chunk: { name: 'townhouse chunk', tier: 3, meshKey: 'townhouseChunk', radius: 2.15, volume: 12.5, color: '#c7bca8', collectRatio: 0.78 },
  store_sign: { name: 'store sign', tier: 3, meshKey: 'storeSign', radius: 1.0, volume: 1.2, color: '#f2d25f', collectRatio: 0.82 },
  station_roof_section: { name: 'train station roof section', tier: 3, meshKey: 'roofSection', radius: 1.55, volume: 3.0, color: COLORS.stationRoof, collectRatio: 0.78 },
  small_building: { name: 'small downtown building', tier: 3, meshKey: 'buildingChunk', radius: 3.8, volume: 36, color: '#d0d3d8', collectRatio: 0.74 },

  landmark_hockey_puck: { name: 'World\'s Largest Hockey Puck', tier: 3, meshKey: 'hockeyPuck', radius: 0.92, volume: 2.0, color: COLORS.puckBlack, iconic: true, collectRatio: 0.86 },
  landmark_hockey_stick: { name: 'World\'s Largest Hockey Stick', tier: 3, meshKey: 'hockeyStick', radius: 6.1, volume: 82, color: COLORS.hockeyWood, iconic: true, collectRatio: 0.72 },
  landmark_duncan_garage_sign: { name: 'Duncan Garage sign', tier: 3, meshKey: 'garageSign', radius: 2.2, volume: 8.5, color: COLORS.garageRed, iconic: true, collectRatio: 0.78 },

  soccer_goal: { name: 'soccer goal', tier: 2, meshKey: 'soccerGoal', radius: 1.25, volume: 2.2, color: '#ffffff', collectRatio: 0.76 },
  baseball_backstop: { name: 'baseball backstop', tier: 3, meshKey: 'baseballBackstop', radius: 2.6, volume: 18.0, color: '#abb5be', collectRatio: 0.72 },
  school_bus: { name: 'parked school bus', tier: 3, meshKey: 'schoolBus', radius: 2.85, volume: 32.0, color: '#f59e0b', collectRatio: 0.7 },
  school_desk: { name: 'school desk', tier: 1, meshKey: 'schoolDesk', radius: 0.28, volume: 0.04, color: '#d97706' },
  lockers: { name: 'school lockers', tier: 2, meshKey: 'lockers', radius: 0.62, volume: 0.85, color: '#4b5563', collectRatio: 0.82 },
  hurdle: { name: 'track hurdle', tier: 1, meshKey: 'hurdle', radius: 0.35, volume: 0.08, color: '#ef4444' },
  high_jump_pad: { name: 'high jump crash pad', tier: 2, meshKey: 'highJumpPad', radius: 1.45, volume: 3.5, color: '#10b981', collectRatio: 0.8 },
  lawnmower: { name: 'riding lawnmower', tier: 2, meshKey: 'lawnmower', radius: 0.58, volume: 0.28, color: '#22c55e', collectRatio: 0.84 },
  driftwood: { name: 'river driftwood', tier: 2, meshKey: 'driftwood', radius: 0.85, volume: 1.2, color: '#8c6239', collectRatio: 0.8 },
  picnic_table: { name: 'picnic table', tier: 2, meshKey: 'picnicTable', radius: 0.95, volume: 0.82, color: '#a0522d', collectRatio: 0.82 },
  river_tube: { name: 'river inner tube', tier: 1, meshKey: 'riverTube', radius: 0.42, volume: 0.12, color: '#ef4444' },
  railway_car: { name: 'E&N cargo railway car', tier: 3, meshKey: 'railwayCar', radius: 4.5, volume: 95.0, color: '#a62d2d', collectRatio: 0.68 },
  baggage_cart: { name: 'station baggage cart', tier: 2, meshKey: 'baggageCart', radius: 0.72, volume: 0.38, color: '#8b5a2b', collectRatio: 0.8 },
  caboose: { name: 'historic railway caboose', tier: 3, meshKey: 'caboose', radius: 3.8, volume: 68.0, color: '#991b1b', collectRatio: 0.7 }
};

const materialCache = new Map();
const geometryCache = new Map();

export function createMaterial(meshKey) {
  if (materialCache.has(meshKey)) return materialCache.get(meshKey);
  const material = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    roughness: 0.72,
    metalness: meshKey === 'streetLamp' || meshKey === 'roadSign' ? 0.16 : 0.02,
    vertexColors: true
  });
  materialCache.set(meshKey, material);
  return material;
}

export function createGeometry(meshKey) {
  if (geometryCache.has(meshKey)) return geometryCache.get(meshKey);
  let geometry;
  switch (meshKey) {
    case 'leaf':
      geometry = new THREE.BoxGeometry(1.6, 0.06, 0.55, 1, 1, 1);
      break;
    case 'cup':
      geometry = new THREE.CylinderGeometry(0.42, 0.32, 0.92, 10, 1);
      break;
    case 'stone':
      geometry = new THREE.DodecahedronGeometry(0.7, 0);
      break;
    case 'toy':
      geometry = new THREE.BoxGeometry(1, 1, 1);
      break;
    case 'pinecone':
      geometry = new THREE.ConeGeometry(0.48, 1, 8, 2);
      break;
    case 'takeout':
      geometry = new THREE.BoxGeometry(1.25, 0.48, 0.9);
      break;
    case 'trafficCone':
      geometry = createTrafficConeGeometry();
      break;
    case 'gardenPot':
      geometry = new THREE.CylinderGeometry(0.52, 0.38, 0.7, 8, 1);
      break;
    case 'produceCrate':
      geometry = createProduceCrateGeometry();
      break;
    case 'muffin':
      geometry = createMuffinGeometry();
      break;
    case 'flowerBucket':
      geometry = createFlowerBucketGeometry();
      break;
    case 'bicycle':
      geometry = createBicycleGeometry();
      break;
    case 'marketTent':
      geometry = createMarketTentGeometry();
      break;
    case 'totem':
      geometry = createTotemGeometry();
      break;
    case 'streetLamp':
      geometry = createStreetLampGeometry();
      break;
    case 'bench':
      geometry = createBenchGeometry();
      break;
    case 'trashBin':
      geometry = new THREE.CylinderGeometry(0.45, 0.4, 0.9, 8, 1);
      break;
    case 'chair':
      geometry = createChairGeometry();
      break;
    case 'roadSign':
      geometry = createRoadSignGeometry();
      break;
    case 'car':
      geometry = createCarGeometry();
      break;
    case 'townhouseChunk':
      geometry = createTownhouseChunkGeometry();
      break;
    case 'storeSign':
      geometry = new THREE.BoxGeometry(2.0, 0.8, 0.18);
      break;
    case 'roofSection':
      geometry = createRoofSectionGeometry();
      break;
    case 'buildingChunk':
      geometry = createBuildingChunkGeometry();
      break;
    case 'hockeyPuck':
      geometry = new THREE.CylinderGeometry(0.455, 0.455, 0.24, 24, 1);
      break;
    case 'hockeyStick':
      geometry = createHockeyStickGeometry();
      break;
    case 'garageSign':
      geometry = createGarageSignGeometry();
      break;
    case 'soccerGoal':
      geometry = createSoccerGoalGeometry();
      break;
    case 'baseballBackstop':
      geometry = createBaseballBackstopGeometry();
      break;
    case 'schoolBus':
      geometry = createSchoolBusGeometry();
      break;
    case 'schoolDesk':
      geometry = createSchoolDeskGeometry();
      break;
    case 'lockers':
      geometry = createLockersGeometry();
      break;
    case 'hurdle':
      geometry = createHurdleGeometry();
      break;
    case 'highJumpPad':
      geometry = createHighJumpPadGeometry();
      break;
    case 'lawnmower':
      geometry = createLawnmowerGeometry();
      break;
    case 'driftwood':
      geometry = createDriftwoodGeometry();
      break;
    case 'picnicTable':
      geometry = createPicnicTableGeometry();
      break;
    case 'riverTube':
      geometry = createRiverTubeGeometry();
      break;
    case 'railwayCar':
      geometry = createRailwayCarGeometry();
      break;
    case 'baggageCart':
      geometry = createBaggageCartGeometry();
      break;
    case 'caboose':
      geometry = createCabooseGeometry();
      break;
    default:
      geometry = new THREE.BoxGeometry(1, 1, 1);
  }
  geometry.computeBoundingSphere();
  geometryCache.set(meshKey, geometry);
  return geometry;
}

function translated(geometry, x, y, z) {
  geometry.translate(x, y, z);
  return geometry;
}

function scaled(geometry, x, y, z) {
  geometry.scale(x, y, z);
  return geometry;
}

function createTrafficConeGeometry() {
  return mergeGeometries([
    translated(new THREE.BoxGeometry(1.0, 0.14, 1.0), 0, -0.43, 0),
    translated(new THREE.ConeGeometry(0.38, 1.0, 8), 0, 0.1, 0)
  ]);
}

function createProduceCrateGeometry() {
  return mergeGeometries([
    translated(new THREE.BoxGeometry(0.9, 0.48, 0.68), 0, 0.2, 0),
    translated(new THREE.BoxGeometry(0.78, 0.08, 0.06), 0, 0.48, -0.32),
    translated(new THREE.BoxGeometry(0.78, 0.08, 0.06), 0, 0.48, 0.32),
    translated(new THREE.SphereGeometry(0.12, 8, 6), -0.22, 0.52, 0.02),
    translated(new THREE.SphereGeometry(0.12, 8, 6), 0.12, 0.52, -0.12),
    translated(new THREE.SphereGeometry(0.12, 8, 6), 0.28, 0.52, 0.16)
  ]);
}

function createMuffinGeometry() {
  return mergeGeometries([
    translated(new THREE.CylinderGeometry(0.28, 0.22, 0.25, 10, 1), 0, 0.1, 0),
    translated(new THREE.SphereGeometry(0.28, 10, 6), 0, 0.28, 0)
  ]);
}

function createFlowerBucketGeometry() {
  return mergeGeometries([
    translated(new THREE.CylinderGeometry(0.28, 0.22, 0.48, 9, 1), 0, 0.2, 0),
    translated(new THREE.CylinderGeometry(0.035, 0.035, 0.68, 5), -0.14, 0.62, 0).rotateZ(0.18),
    translated(new THREE.CylinderGeometry(0.035, 0.035, 0.72, 5), 0.12, 0.62, 0.08).rotateZ(-0.15),
    translated(new THREE.SphereGeometry(0.12, 8, 6), -0.2, 0.98, 0),
    translated(new THREE.SphereGeometry(0.12, 8, 6), 0.18, 1.0, 0.08),
    translated(new THREE.SphereGeometry(0.1, 8, 6), 0.02, 0.92, -0.16)
  ]);
}

function createBicycleGeometry() {
  return mergeGeometries([
    translated(new THREE.TorusGeometry(0.28, 0.035, 6, 12), -0.48, -0.2, 0),
    translated(new THREE.TorusGeometry(0.28, 0.035, 6, 12), 0.48, -0.2, 0),
    translated(new THREE.BoxGeometry(1.05, 0.06, 0.06), 0, 0.05, 0),
    translated(new THREE.BoxGeometry(0.08, 0.56, 0.06), -0.18, 0.04, 0),
    translated(new THREE.BoxGeometry(0.55, 0.06, 0.06), 0.26, 0.3, 0)
  ]);
}

function createMarketTentGeometry() {
  return mergeGeometries([
    translated(new THREE.BoxGeometry(1.8, 0.12, 1.8), 0, 0.85, 0),
    translated(new THREE.ConeGeometry(1.35, 0.9, 4), 0, 1.34, 0),
    translated(new THREE.BoxGeometry(0.08, 1.55, 0.08), -0.78, 0.0, -0.78),
    translated(new THREE.BoxGeometry(0.08, 1.55, 0.08), 0.78, 0.0, -0.78),
    translated(new THREE.BoxGeometry(0.08, 1.55, 0.08), -0.78, 0.0, 0.78),
    translated(new THREE.BoxGeometry(0.08, 1.55, 0.08), 0.78, 0.0, 0.78)
  ]);
}

function createTotemGeometry() {
  return mergeGeometries([
    new THREE.CylinderGeometry(0.24, 0.26, 2.2, 8, 4),
    translated(new THREE.BoxGeometry(0.56, 0.22, 0.12), 0, 0.45, 0.2),
    translated(new THREE.BoxGeometry(0.42, 0.18, 0.12), 0, -0.35, 0.2),
    translated(new THREE.ConeGeometry(0.22, 0.35, 4), 0, 1.28, 0)
  ]);
}

function createStreetLampGeometry() {
  return mergeGeometries([
    translated(new THREE.CylinderGeometry(0.06, 0.06, 3.4, 8), 0, 1.5, 0),
    translated(new THREE.BoxGeometry(0.85, 0.06, 0.06), 0.38, 3.18, 0),
    translated(new THREE.SphereGeometry(0.18, 10, 8), 0.82, 3.05, 0)
  ]);
}

function createBenchGeometry() {
  return mergeGeometries([
    translated(new THREE.BoxGeometry(1.6, 0.16, 0.35), 0, 0.45, 0),
    translated(new THREE.BoxGeometry(1.6, 0.16, 0.22), 0, 0.82, -0.25),
    translated(new THREE.BoxGeometry(0.1, 0.55, 0.1), -0.62, 0.18, 0.08),
    translated(new THREE.BoxGeometry(0.1, 0.55, 0.1), 0.62, 0.18, 0.08)
  ]);
}

function createChairGeometry() {
  return mergeGeometries([
    translated(new THREE.BoxGeometry(0.62, 0.08, 0.62), 0, 0.48, 0),
    translated(new THREE.BoxGeometry(0.62, 0.78, 0.08), 0, 0.78, -0.32),
    translated(new THREE.BoxGeometry(0.08, 0.52, 0.08), -0.22, 0.18, 0.22),
    translated(new THREE.BoxGeometry(0.08, 0.52, 0.08), 0.22, 0.18, 0.22),
    translated(new THREE.BoxGeometry(0.08, 0.52, 0.08), -0.22, 0.18, -0.22),
    translated(new THREE.BoxGeometry(0.08, 0.52, 0.08), 0.22, 0.18, -0.22)
  ]);
}

function createRoadSignGeometry() {
  return mergeGeometries([
    translated(new THREE.CylinderGeometry(0.05, 0.05, 2.1, 8), 0, 0.9, 0),
    translated(new THREE.BoxGeometry(0.95, 0.58, 0.08), 0, 1.9, 0)
  ]);
}

function createCarGeometry() {
  return mergeGeometries([
    translated(new THREE.BoxGeometry(1.8, 0.68, 3.2), 0, 0.42, 0),
    translated(new THREE.BoxGeometry(1.28, 0.52, 1.25), 0, 0.96, -0.2),
    translated(new THREE.CylinderGeometry(0.23, 0.23, 0.18, 12), -0.98, 0.22, -0.88).rotateZ(Math.PI / 2),
    translated(new THREE.CylinderGeometry(0.23, 0.23, 0.18, 12), 0.98, 0.22, -0.88).rotateZ(Math.PI / 2),
    translated(new THREE.CylinderGeometry(0.23, 0.23, 0.18, 12), -0.98, 0.22, 0.92).rotateZ(Math.PI / 2),
    translated(new THREE.CylinderGeometry(0.23, 0.23, 0.18, 12), 0.98, 0.22, 0.92).rotateZ(Math.PI / 2)
  ]);
}

function createTownhouseChunkGeometry() {
  return mergeGeometries([
    translated(new THREE.BoxGeometry(2.4, 1.45, 1.65), 0, 0.75, 0),
    translated(new THREE.ConeGeometry(1.65, 0.68, 4), 0, 1.82, 0).rotateY(Math.PI / 4)
  ]);
}

function createRoofSectionGeometry() {
  return scaled(new THREE.ConeGeometry(1.3, 0.6, 4), 1.8, 0.65, 1).rotateY(Math.PI / 4);
}

function createBuildingChunkGeometry() {
  return mergeGeometries([
    translated(new THREE.BoxGeometry(3.3, 3.3, 2.2), 0, 1.65, 0),
    translated(new THREE.BoxGeometry(3.5, 0.32, 2.4), 0, 3.46, 0)
  ]);
}

function createHockeyStickGeometry() {
  const shaft = translated(new THREE.BoxGeometry(52.0, 0.914, 1.219), 4.5, 0, 0);
  const blade = translated(new THREE.BoxGeometry(11.0, 1.2, 1.219), -26.0, -1.45, 0);
  blade.rotateZ(-0.22);
  const heel = translated(new THREE.BoxGeometry(2.4, 0.914, 1.219), -20.6, -0.62, 0);
  heel.rotateZ(-0.1);
  return mergeGeometries([shaft, blade, heel]);
}

function createGarageSignGeometry() {
  return mergeGeometries([
    new THREE.BoxGeometry(12, 1.6, 0.32),
    translated(new THREE.BoxGeometry(11.4, 0.22, 0.38), 0, 0.52, 0.02),
    translated(new THREE.BoxGeometry(11.4, 0.22, 0.38), 0, -0.52, 0.02)
  ]);
}

function createSoccerGoalGeometry() {
  return mergeGeometries([
    translated(new THREE.BoxGeometry(0.12, 1.8, 0.12), -1.2, 0, 0),
    translated(new THREE.BoxGeometry(0.12, 1.8, 0.12), 1.2, 0, 0),
    translated(new THREE.BoxGeometry(2.52, 0.12, 0.12), 0, 0.9, 0),
    translated(new THREE.BoxGeometry(0.08, 0.1, 1.2), -1.2, -0.85, -0.6),
    translated(new THREE.BoxGeometry(0.08, 0.1, 1.2), 1.2, -0.85, -0.6),
    translated(new THREE.BoxGeometry(2.48, 0.08, 0.08), 0, -0.86, -1.2),
    translated(new THREE.BoxGeometry(0.08, 2.1, 0.08), -1.2, 0, -0.6).rotateX(-0.5),
    translated(new THREE.BoxGeometry(0.08, 2.1, 0.08), 1.2, 0, -0.6).rotateX(-0.5)
  ]);
}

function createBaseballBackstopGeometry() {
  return mergeGeometries([
    translated(new THREE.BoxGeometry(3.5, 3.8, 0.08), 0, 1.9, 0),
    translated(new THREE.BoxGeometry(2.2, 3.8, 0.08), -1.6, 1.9, 0.8).rotateY(0.6),
    translated(new THREE.BoxGeometry(2.2, 3.8, 0.08), 1.6, 1.9, 0.8).rotateY(-0.6),
    translated(new THREE.CylinderGeometry(0.08, 0.08, 4.4, 6), -1.75, 2.2, 0),
    translated(new THREE.CylinderGeometry(0.08, 0.08, 4.4, 6), 1.75, 2.2, 0)
  ]);
}

function createSchoolBusGeometry() {
  return mergeGeometries([
    translated(new THREE.BoxGeometry(2.2, 1.8, 5.2), 0, 1.1, 0),
    translated(new THREE.BoxGeometry(1.8, 1.1, 1.3), 0, 0.65, 2.6 + 0.65),
    translated(new THREE.CylinderGeometry(0.48, 0.48, 0.32, 10), -1.1, 0.48, 2.0).rotateZ(Math.PI / 2),
    translated(new THREE.CylinderGeometry(0.48, 0.48, 0.32, 10), 1.1, 0.48, 2.0).rotateZ(Math.PI / 2),
    translated(new THREE.CylinderGeometry(0.48, 0.48, 0.32, 10), -1.1, 0.48, -1.8).rotateZ(Math.PI / 2),
    translated(new THREE.CylinderGeometry(0.48, 0.48, 0.32, 10), 1.1, 0.48, -1.8).rotateZ(Math.PI / 2)
  ]);
}

function createSchoolDeskGeometry() {
  return mergeGeometries([
    translated(new THREE.BoxGeometry(0.6, 0.05, 0.5), 0, 0.68, 0),
    translated(new THREE.BoxGeometry(0.38, 0.04, 0.38), 0, 0.4, -0.42),
    translated(new THREE.BoxGeometry(0.38, 0.35, 0.04), 0, 0.58, -0.6),
    translated(new THREE.BoxGeometry(0.04, 0.68, 0.04), -0.26, 0.34, 0.22),
    translated(new THREE.BoxGeometry(0.04, 0.68, 0.04), 0.26, 0.34, 0.22),
    translated(new THREE.BoxGeometry(0.04, 0.68, 0.04), -0.26, 0.34, -0.22),
    translated(new THREE.BoxGeometry(0.04, 0.68, 0.04), 0.26, 0.34, -0.22)
  ]);
}

function createLockersGeometry() {
  return mergeGeometries([
    translated(new THREE.BoxGeometry(1.6, 2.0, 0.54), 0, 1.0, 0),
    translated(new THREE.BoxGeometry(1.4, 0.08, 0.04), 0, 1.8, 0.28),
    translated(new THREE.BoxGeometry(1.4, 0.08, 0.04), 0, 0.2, 0.28)
  ]);
}

function createHurdleGeometry() {
  return mergeGeometries([
    translated(new THREE.BoxGeometry(1.15, 0.1, 0.05), 0, 0.72, 0),
    translated(new THREE.BoxGeometry(0.05, 0.72, 0.05), -0.55, 0.36, 0),
    translated(new THREE.BoxGeometry(0.05, 0.72, 0.05), 0.55, 0.36, 0),
    translated(new THREE.BoxGeometry(0.05, 0.04, 0.52), -0.55, 0.02, 0),
    translated(new THREE.BoxGeometry(0.05, 0.04, 0.52), 0.55, 0.02, 0)
  ]);
}

function createHighJumpPadGeometry() {
  return mergeGeometries([
    translated(new THREE.BoxGeometry(2.8, 0.52, 1.8), 0, 0.26, 0),
    translated(new THREE.CylinderGeometry(0.04, 0.04, 1.45, 6), -1.5, 0.72, 0),
    translated(new THREE.CylinderGeometry(0.04, 0.04, 1.45, 6), 1.5, 0.72, 0),
    translated(new THREE.CylinderGeometry(0.02, 0.02, 3.12, 6), 0, 1.25, 0).rotateY(Math.PI / 2)
  ]);
}

function createLawnmowerGeometry() {
  return mergeGeometries([
    translated(new THREE.BoxGeometry(0.85, 0.28, 1.25), 0, 0.2, 0),
    translated(new THREE.BoxGeometry(0.55, 0.38, 0.62), 0, 0.48, 0.25),
    translated(new THREE.BoxGeometry(0.48, 0.35, 0.1), 0, 0.62, -0.32),
    translated(new THREE.BoxGeometry(0.04, 0.45, 0.04), 0, 0.52, 0.12).rotateX(0.2),
    translated(new THREE.CylinderGeometry(0.18, 0.18, 0.16, 8), -0.44, 0.18, 0.42).rotateZ(Math.PI / 2),
    translated(new THREE.CylinderGeometry(0.18, 0.18, 0.16, 8), 0.44, 0.18, 0.42).rotateZ(Math.PI / 2),
    translated(new THREE.CylinderGeometry(0.24, 0.24, 0.18, 8), -0.44, 0.24, -0.42).rotateZ(Math.PI / 2),
    translated(new THREE.CylinderGeometry(0.24, 0.24, 0.18, 8), 0.44, 0.24, -0.42).rotateZ(Math.PI / 2)
  ]);
}

function createDriftwoodGeometry() {
  return mergeGeometries([
    translated(new THREE.CylinderGeometry(0.3, 0.38, 1.85, 6), 0, 0.25, 0).rotateZ(0.22),
    translated(new THREE.CylinderGeometry(0.14, 0.18, 1.1, 6), 0.45, 0.68, -0.22).rotateX(-0.5).rotateZ(-0.4),
    translated(new THREE.BoxGeometry(0.44, 0.22, 0.62), -0.65, 0.08, 0.3),
    translated(new THREE.BoxGeometry(0.38, 0.18, 0.72), 0.65, 0.08, -0.3)
  ]);
}

function createPicnicTableGeometry() {
  return mergeGeometries([
    translated(new THREE.BoxGeometry(1.8, 0.06, 0.85), 0, 0.76, 0),
    translated(new THREE.BoxGeometry(1.8, 0.05, 0.28), 0, 0.45, -0.65),
    translated(new THREE.BoxGeometry(1.8, 0.05, 0.28), 0, 0.45, 0.65),
    translated(new THREE.BoxGeometry(0.08, 0.84, 0.08), -0.7, 0.38, 0.32).rotateX(0.4),
    translated(new THREE.BoxGeometry(0.08, 0.84, 0.08), -0.7, 0.38, -0.32).rotateX(-0.4),
    translated(new THREE.BoxGeometry(0.08, 0.84, 0.08), 0.7, 0.38, 0.32).rotateX(0.4),
    translated(new THREE.BoxGeometry(0.08, 0.84, 0.08), 0.7, 0.38, -0.32).rotateX(-0.4)
  ]);
}

function createRiverTubeGeometry() {
  return new THREE.TorusGeometry(0.38, 0.12, 8, 16);
}

function createRailwayCarGeometry() {
  return mergeGeometries([
    translated(new THREE.BoxGeometry(2.35, 0.22, 6.8), 0, 0.45, 0),
    translated(new THREE.BoxGeometry(2.35, 1.45, 6.6), 0, 1.25, 0),
    translated(new THREE.BoxGeometry(2.45, 0.12, 6.8), 0, 2.0, 0),
    translated(new THREE.BoxGeometry(0.08, 1.15, 1.8), 1.2, 1.2, 0),
    translated(new THREE.CylinderGeometry(0.38, 0.38, 0.16, 10), -0.92, 0.38, 2.2).rotateZ(Math.PI / 2),
    translated(new THREE.CylinderGeometry(0.38, 0.38, 0.16, 10), 0.92, 0.38, 2.2).rotateZ(Math.PI / 2),
    translated(new THREE.CylinderGeometry(0.38, 0.38, 0.16, 10), -0.92, 0.38, -2.2).rotateZ(Math.PI / 2),
    translated(new THREE.CylinderGeometry(0.38, 0.38, 0.16, 10), 0.92, 0.38, -2.2).rotateZ(Math.PI / 2)
  ]);
}

function createBaggageCartGeometry() {
  return mergeGeometries([
    translated(new THREE.BoxGeometry(0.9, 0.1, 1.45), 0, 0.32, 0),
    translated(new THREE.BoxGeometry(0.85, 0.85, 0.05), 0, 0.72, 0.7),
    translated(new THREE.BoxGeometry(0.85, 0.85, 0.05), 0, 0.72, -0.7),
    translated(new THREE.BoxGeometry(0.85, 0.05, 0.05), 0, 1.1, 0.72),
    translated(new THREE.CylinderGeometry(0.18, 0.18, 0.08, 8), -0.38, 0.18, 0.45).rotateZ(Math.PI / 2),
    translated(new THREE.CylinderGeometry(0.18, 0.18, 0.08, 8), 0.38, 0.18, 0.45).rotateZ(Math.PI / 2),
    translated(new THREE.CylinderGeometry(0.18, 0.18, 0.08, 8), -0.38, 0.18, -0.45).rotateZ(Math.PI / 2),
    translated(new THREE.CylinderGeometry(0.18, 0.18, 0.08, 8), 0.38, 0.18, -0.45).rotateZ(Math.PI / 2)
  ]);
}

function createCabooseGeometry() {
  return mergeGeometries([
    translated(new THREE.BoxGeometry(2.35, 0.24, 6.2), 0, 0.45, 0),
    translated(new THREE.BoxGeometry(2.32, 1.5, 5.2), 0, 1.3, 0),
    translated(new THREE.BoxGeometry(1.85, 0.52, 1.45), 0, 2.25, -0.3),
    translated(new THREE.BoxGeometry(2.32, 0.05, 0.55), 0, 0.48, 2.8),
    translated(new THREE.BoxGeometry(2.32, 0.05, 0.55), 0, 0.48, -2.8),
    translated(new THREE.BoxGeometry(0.04, 1.4, 0.34), -0.92, 1.1, 2.9),
    translated(new THREE.BoxGeometry(0.04, 1.4, 0.34), -0.92, 1.1, -2.9),
    translated(new THREE.CylinderGeometry(0.38, 0.38, 0.16, 10), -0.92, 0.38, 1.8).rotateZ(Math.PI / 2),
    translated(new THREE.CylinderGeometry(0.38, 0.38, 0.16, 10), 0.92, 0.38, 1.8).rotateZ(Math.PI / 2),
    translated(new THREE.CylinderGeometry(0.38, 0.38, 0.16, 10), -0.92, 0.38, -1.8).rotateZ(Math.PI / 2),
    translated(new THREE.CylinderGeometry(0.38, 0.38, 0.16, 10), 0.92, 0.38, -1.8).rotateZ(Math.PI / 2)
  ]);
}

export function tierLabel(tier) {
  if (tier === 1) return 'Small';
  if (tier === 2) return 'Medium';
  return 'Large';
}

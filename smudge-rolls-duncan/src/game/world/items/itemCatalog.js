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
  landmark_duncan_garage_sign: { name: 'Duncan Garage sign', tier: 3, meshKey: 'garageSign', radius: 2.2, volume: 8.5, color: COLORS.garageRed, iconic: true, collectRatio: 0.78 }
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

export function tierLabel(tier) {
  if (tier === 1) return 'Small';
  if (tier === 2) return 'Medium';
  return 'Large';
}

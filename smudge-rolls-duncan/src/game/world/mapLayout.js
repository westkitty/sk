export const MAP_SEED = 20260521;

export const REAL_WORLD_ANCHORS = {
  duncanCenter: {
    label: 'Downtown Duncan approximate center from OpenStreetMap wiki',
    lat: 48.7775,
    lon: -123.6998
  },
  stoneridgeRoad: {
    label: '6030 Stoneridge Road generalized private-residence anchor',
    lat: 48.7928,
    lon: -123.7158
  },
  cowichanCommunityCentre: {
    label: 'Cowichan Community Centre, 2687 James Street',
    lat: 48.783527,
    lon: -123.702685
  },
  duncanTrainStation: {
    label: 'Former E&N Duncan Train Station / Cowichan Valley Museum',
    lat: 48.77806,
    lon: -123.70694
  },
  duncanGarage: {
    label: 'Duncan Garage Cafe and Bakery, 330 Duncan Street',
    lat: 48.7791,
    lon: -123.7044
  },
  mountTzouhalem: {
    label: 'Mount Tzouhalem ridge backdrop anchor',
    lat: 48.7914,
    lon: -123.6333
  }
};

export const WORLD_BOUNDS = {
  minX: -170,
  maxX: 165,
  minZ: -145,
  maxZ: 115
};

export const ZONES = {
  stoneridge: {
    name: '6030 Stoneridge Road - North Cowichan',
    center: [-105, 0, 58],
    size: [82, 56]
  },
  transition: {
    name: 'Transition Roads - Vancouver Island edges',
    center: [-45, 0, 8],
    size: [130, 72]
  },
  downtown: {
    name: 'Downtown Duncan - City of Totems',
    center: [16, 0, -62],
    size: [116, 84]
  },
  communityCentre: {
    name: 'Cowichan Community Centre',
    center: [104, 0, -75],
    size: [82, 68]
  },
  station: {
    name: 'E&N Duncan Train Station',
    center: [-36, 0, -55],
    size: [54, 38]
  },
  somenosMarsh: {
    name: 'Somenos Marsh Basin',
    center: [122, 0, -128],
    size: [72, 72]
  },
  cowichanRiver: {
    name: 'Cowichan River Channel',
    center: [0, 0, 104],
    size: [340, 24]
  },
  somenosFields: {
    name: 'École Mount Prevost & Evans Park',
    center: [0, 0, -118],
    size: [140, 52]
  },
  sportsplex: {
    name: 'Duncan Sportsplex Athletic Track',
    center: [114, 0, -25],
    size: [84, 52]
  },
  mcAdamPark: {
    name: 'McAdam Park & River Trails',
    center: [0, 0, 84],
    size: [160, 28]
  },
  railwayPark: {
    name: 'Charles Hoey Railway Park',
    center: [-36, 0, -32],
    size: [54, 30]
  }
};

export const ROADS = [
  { id: 'stoneridge_loop_north', x: -105, z: 56, width: 9, length: 88, rotation: Math.PI / 2, name: 'Stoneridge Road loop' },
  { id: 'driveway_spine', x: -105, z: 24, width: 7, length: 78, rotation: Math.PI / 2, name: 'Townhouse driveways' },
  { id: 'transition_west', x: -66, z: 6, width: 10, length: 116, rotation: Math.PI / 4, name: 'Compressed west approach' },
  { id: 'canada_avenue', x: -24, z: -58, width: 11, length: 118, rotation: 0, name: 'Canada Avenue analogue' },
  { id: 'station_street', x: 9, z: -54, width: 10, length: 112, rotation: Math.PI / 2, name: 'Station Street analogue' },
  { id: 'duncan_street', x: 24, z: -80, width: 10, length: 92, rotation: 0, name: 'Duncan Street analogue' },
  { id: 'james_street', x: 84, z: -42, width: 12, length: 84, rotation: Math.PI / 2, name: 'James Street analogue' },
  { id: 'skinner_road', x: -86, z: 31, width: 8, length: 64, rotation: Math.PI / 4, name: 'Skinner Road descent' },
  { id: 'cvt_west', x: -128, z: 28, width: 5, length: 94, rotation: 0, isGravel: true, name: 'Cowichan Valley Trail (Gravel)' },
  { id: 'cvt_north', x: -64, z: -88, width: 5, length: 134, rotation: Math.PI / 2, isGravel: true, name: 'Cowichan Valley Trail (Gravel)' },
  { id: 'somenos_road', x: 48, z: -116, width: 9, length: 68, rotation: 0, name: 'Somenos Road' },
  { id: 'sherman_road', x: -8, z: -116, width: 9, length: 104, rotation: Math.PI / 2, name: 'Sherman Road' },
  { id: 'craig_street', x: -6, z: -76, width: 9, length: 78, rotation: 0, name: 'Craig Street' },
  { id: 'highway_1', x: 62, z: -88, width: 13, length: 88, rotation: 0, name: 'Trans-Canada Highway' },
  { id: 'sportsplex_access', x: 104, z: -48, width: 8, length: 34, rotation: 0, name: 'Sportsplex Access Road' },
  { id: 'mcadam_trail', x: 0, z: 86, width: 6, length: 180, rotation: Math.PI / 2, isGravel: true, name: 'McAdam River Trail (Gravel)' }
];

export const LANDMARKS = {
  communityCentre: {
    position: [113, 0, -90],
    size: [50, 10, 44],
    actualFootprintM: [125.93, 111.55],
    compression: 0.4
  },
  hockeyStick: {
    position: [112, 8.2, -67.5],
    rotation: [0, 0, 0.05],
    lengthM: 62.48,
    shaftWidthM: 0.914,
    shaftDepthM: 1.219
  },
  hockeyPuck: {
    position: [88, 7.7, -67.5],
    rotation: [Math.PI / 2, 0, 0],
    diameterM: 0.91
  },
  trainStation: {
    position: [-42, 0, -57],
    size: [35.04, 5.8, 19.07]
  },
  duncanGarage: {
    position: [22, 0, -82],
    size: [37.24, 8.0, 18.51]
  },
  garageSign: {
    position: [22, 6.3, -91.8],
    rotation: [0, 0, 0],
    scale: [12, 1.8, 0.35]
  }
};

export const TOTEM_PATH_POINTS = [
  [-52, 0, -68], [-38, 0, -68], [-24, 0, -68], [-10, 0, -68], [5, 0, -70],
  [18, 0, -70], [32, 0, -72], [45, 0, -72], [-35, 0, -38], [-18, 0, -40],
  [0, 0, -43], [16, 0, -43], [32, 0, -43], [47, 0, -45], [-55, 0, -50],
  [-55, 0, -35], [-55, 0, -20], [12, 0, -92], [27, 0, -94], [42, 0, -94]
];

export const TREE_BANDS = [
  { type: 'garryOak', count: 72, zone: 'transition' },
  { type: 'garryOak', count: 42, zone: 'downtown' },
  { type: 'douglasFir', count: 52, zone: 'communityCentre' },
  { type: 'arbutus', count: 24, zone: 'transition' },
  { type: 'douglasFir', count: 32, zone: 'somenosFields' },
  { type: 'garryOak', count: 24, zone: 'mcAdamPark' },
  { type: 'arbutus', count: 16, zone: 'sportsplex' },
  { type: 'garryOak', count: 12, zone: 'railwayPark' }
];

export function resolveZoneName(x, z) {
  for (const zone of Object.values(ZONES)) {
    const [cx, , cz] = zone.center;
    const [sx, sz] = zone.size;
    if (x >= cx - sx / 2 && x <= cx + sx / 2 && z >= cz - sz / 2 && z <= cz + sz / 2) {
      return zone.name;
    }
  }
  return 'Cowichan Valley compressed route';
}

export function getTerrainHeight(x, z) {
  // 1. Somenos Marsh Basin (North-East Waters)
  // Marsh center is roughly X: 122, Z: -128 with radius 36
  const marshDx = x - 122;
  const marshDz = z - (-128);
  const marshDist = Math.hypot(marshDx, marshDz);
  if (marshDist < 36) {
    // Deepest part is Y: -1.5m, smoothly sloping up at the edges
    const t = marshDist / 36;
    return -1.5 * (1 - t * t);
  }

  // 2. Cowichan River Bed (South Waters)
  // River runs along the south boundary, roughly Z: 104 with width 14.
  if (z > 92) {
    const riverZ = 104;
    const distToCenter = Math.abs(z - riverZ);
    if (distToCenter < 12) {
      const t = distToCenter / 12;
      return -1.6 * (1 - t * t);
    }
  }

  // 3. West Hills (Stoneridge starting slope)
  // Stoneridge cul-de-sac is elevated up to Y: 0.85m at X = -140, sloping down to Y: 0m at X = -70.
  if (x < -70) {
    const t = Math.min(1, (-70 - x) / 70);
    return 0.85 * t * t;
  }

  return 0; // Default flat valley floor
}

export const STATIC_COLLIDERS = [
  {
    id: "en_train_station",
    name: "E&N Train Station",
    min: [-47.0, 0.0, -62.0],
    max: [-37.0, 8.0, -52.0],
    blocksUntilRadius: 8.0,
    meshKey: "landmark_station"
  },
  {
    id: "duncan_garage_cafe",
    name: "Duncan Garage Cafe",
    min: [17.0, 0.0, -87.0],
    max: [27.0, 10.0, -77.0],
    blocksUntilRadius: 9.0,
    meshKey: "landmark_garage"
  },
  {
    id: "community_centre_core",
    name: "Cowichan Community Centre Core",
    min: [88.0, 0.0, -112.0],
    max: [138.0, 15.0, -68.0],
    blocksUntilRadius: Infinity,
    meshKey: "landmark_community_centre"
  },
  {
    id: "mirrored_twin_duplex",
    name: "6010 Stoneridge Road Duplex (Closed)",
    min: [-121.5, 0.0, 52.0],
    max: [-107.5, 8.0, 68.0],
    blocksUntilRadius: Infinity,
    meshKey: "landmark_twin_duplex"
  },
  {
    id: "downtown_shops_north_west",
    name: "Station Street Boutiques (North West)",
    min: [-39.7, 0.0, -67.4],
    max: [-8.3, 8.0, -58.6],
    blocksUntilRadius: Infinity,
    meshKey: "landmark_downtown_shops"
  },
  {
    id: "downtown_shops_north_east",
    name: "Station Street Boutiques (North East)",
    min: [29.3, 0.0, -67.4],
    max: [60.7, 8.0, -58.6],
    blocksUntilRadius: Infinity,
    meshKey: "landmark_downtown_shops"
  },
  {
    id: "downtown_shops_south_west",
    name: "Station Street Boutiques (South West)",
    min: [-39.7, 0.0, -49.4],
    max: [-19.3, 8.0, -40.6],
    blocksUntilRadius: Infinity,
    meshKey: "landmark_downtown_shops"
  },
  {
    id: "downtown_shops_south_east",
    name: "Station Street Boutiques (South East)",
    min: [29.3, 0.0, -49.4],
    max: [49.7, 8.0, -40.6],
    blocksUntilRadius: Infinity,
    meshKey: "landmark_downtown_shops"
  },
  {
    id: "downtown_shops_canada_east",
    name: "Canada Avenue Boutiques (East)",
    min: [-18.4, 0.0, -102.7],
    max: [-9.6, 8.0, -71.3],
    blocksUntilRadius: Infinity,
    meshKey: "landmark_downtown_shops"
  }
];

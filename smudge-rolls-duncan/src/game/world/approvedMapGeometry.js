import { convertToLocalMeters } from './geoAnchors.js';

// NW and SE corner definitions for georeferencing
export const BOUNDS_GEO = {
  nw: { lat: 48.7960, lon: -123.7220 },
  se: { lat: 48.7690, lon: -123.6880 }
};

// Programmatic conversion helper for coordinate arrays
function makePolyline(coords) {
  return coords.map(([lat, lon]) => {
    const local = convertToLocalMeters(lat, lon);
    return [local.x, local.z];
  });
}

const PLACEHOLDER_SOURCE = {
  sourceStatus: 'placeholder',
  needsVerification: true,
  sourceNote: 'Approved map scaffold geometry; verify against OSM, GeoJSON, GPX, or survey-grade source before treating as sourced.'
};

// 1. Playable Bounds
const nwLocal = convertToLocalMeters(BOUNDS_GEO.nw.lat, BOUNDS_GEO.nw.lon);
const seLocal = convertToLocalMeters(BOUNDS_GEO.se.lat, BOUNDS_GEO.se.lon);

export const APPROVED_PLAYABLE_BOUNDS = {
  id: 'playable_bounds_1to1',
  label: 'Approved 1:1 Stoneridge-to-Downtown Bounding Box',
  nw: [nwLocal.x, nwLocal.z],
  se: [seLocal.x, seLocal.z],
  corners: [
    [nwLocal.x, nwLocal.z], // NW
    [seLocal.x, nwLocal.z], // NE
    [seLocal.x, seLocal.z], // SE
    [nwLocal.x, seLocal.z]  // SW
  ],
  ...PLACEHOLDER_SOURCE,
  gameplayRole: 'approved_map_boundary'
};

// 2. Approved Road Centerlines
export const APPROVED_ROAD_CENTERLINES = [
  {
    id: 'rd_stoneridge',
    label: 'Stoneridge Road',
    ...PLACEHOLDER_SOURCE,
    gameplayRole: 'spawn_approach_road',
    width: 8,
    isGravel: false,
    points: makePolyline([
      [48.7928, -123.7158], // Smudge's house
      [48.7928, -123.7130]  // Lakes Rd intersection
    ])
  },
  {
    id: 'rd_lakes_north',
    label: 'Lakes Road (North segment)',
    ...PLACEHOLDER_SOURCE,
    gameplayRole: 'route_connector_road',
    width: 10,
    isGravel: false,
    points: makePolyline([
      [48.7928, -123.7130],
      [48.7850, -123.7070]
    ])
  },
  {
    id: 'rd_lakes_south',
    label: 'Lakes Road (South segment)',
    ...PLACEHOLDER_SOURCE,
    gameplayRole: 'route_connector_road',
    width: 10,
    isGravel: false,
    points: makePolyline([
      [48.7850, -123.7070],
      [48.7794, -123.7070]
    ])
  },
  {
    id: 'rd_ingram',
    label: 'Ingram Street',
    ...PLACEHOLDER_SOURCE,
    gameplayRole: 'downtown_access_road',
    width: 9,
    isGravel: false,
    points: makePolyline([
      [48.7794, -123.7070],
      [48.7794, -123.7095]
    ])
  },
  {
    id: 'rd_canada_ave',
    label: 'Canada Avenue',
    ...PLACEHOLDER_SOURCE,
    gameplayRole: 'downtown_access_road',
    width: 11,
    isGravel: false,
    points: makePolyline([
      [48.7794, -123.7095],
      [48.7781, -123.7095],
      [48.7750, -123.7069]
    ])
  },
  {
    id: 'rd_station_st',
    label: 'Station Street',
    ...PLACEHOLDER_SOURCE,
    gameplayRole: 'downtown_core_road',
    width: 10,
    isGravel: false,
    points: makePolyline([
      [48.7775, -123.7070],
      [48.7775, -123.6998]
    ])
  },
  {
    id: 'rd_craig_st',
    label: 'Craig Street',
    ...PLACEHOLDER_SOURCE,
    gameplayRole: 'downtown_core_road',
    width: 9,
    isGravel: false,
    points: makePolyline([
      [48.7760, -123.7020],
      [48.7790, -123.7020]
    ])
  },
  {
    id: 'rd_kenneth_st',
    label: 'Kenneth Street',
    ...PLACEHOLDER_SOURCE,
    gameplayRole: 'downtown_core_road',
    width: 9,
    isGravel: false,
    points: makePolyline([
      [48.7785, -123.6998],
      [48.7785, -123.7050]
    ])
  }
];

// 3. Approved Route Polylines
export const APPROVED_ROUTE_POLYLINES = {
  blue_residential: {
    id: 'blue_residential',
    color: 'blue',
    label: 'Blue Residential / Nature Escape Trail',
    sourceStatus: 'placeholder',
    needsVerification: true,
    sourceNote: PLACEHOLDER_SOURCE.sourceNote,
    gameplayRole: 'early_route_band',
    points: makePolyline([
      [48.7928, -123.7158], // Stoneridge Duplex spawn
      [48.7928, -123.7130], // Stoneridge to Lakes Road
      [48.7850, -123.7070], // Lakes Road North descent
      [48.77806, -123.70694] // Train Station
    ])
  },
  orange_athletic: {
    id: 'orange_athletic',
    color: 'orange',
    label: 'Orange Civic / Athletic Hub Loop',
    sourceStatus: 'placeholder',
    needsVerification: true,
    sourceNote: PLACEHOLDER_SOURCE.sourceNote,
    gameplayRole: 'mid_route_band',
    points: makePolyline([
      [48.77806, -123.70694], // Train Station
      [48.7834, -123.7026],   // Giant Hockey Stick / CCC
      [48.783527, -123.702685] // Cowichan Community Centre
    ])
  },
  pink_downtown: {
    id: 'pink_downtown',
    color: 'pink',
    label: 'Pink High-Density Downtown Grid',
    sourceStatus: 'placeholder',
    needsVerification: true,
    sourceNote: PLACEHOLDER_SOURCE.sourceNote,
    gameplayRole: 'downtown_route_band',
    points: makePolyline([
      [48.77806, -123.70694], // Train station start
      [48.7775, -123.7070],   // Canada Ave & Station St
      [48.7775, -123.6998]    // Downtown City Square
    ])
  }
};

// 4. Approved Landmark Footprints
export const APPROVED_LANDMARK_FOOTPRINTS = [
  {
    id: 'stoneridge_duplex',
    label: 'Smudge\'s Stoneridge Duplex',
    type: 'building',
    ...PLACEHOLDER_SOURCE,
    center: makePolyline([[48.7928, -123.7158]])[0],
    size: [24, 18], // width, depth in meters
    gameplayRole: 'player_spawn'
  },
  {
    id: 'community_centre',
    label: 'Cowichan Community Centre',
    type: 'building',
    ...PLACEHOLDER_SOURCE,
    center: makePolyline([[48.783527, -123.702685]])[0],
    size: [60, 50],
    gameplayRole: 'mid_game_hub'
  },
  {
    id: 'giant_hockey_stick',
    label: 'World\'s Largest Hockey Stick and Puck',
    type: 'landmark',
    ...PLACEHOLDER_SOURCE,
    center: makePolyline([[48.7834, -123.7026]])[0],
    size: [45, 5],
    gameplayRole: 'iconic_spawner'
  },
  {
    id: 'train_station',
    label: 'E&N Duncan Train Station / Museum',
    type: 'building',
    ...PLACEHOLDER_SOURCE,
    center: makePolyline([[48.77806, -123.70694]])[0],
    size: [20, 15],
    gameplayRole: 'downtown_entrance'
  },
  {
    id: 'duncan_garage',
    label: 'Duncan Garage Cafe and Bakery',
    type: 'building',
    ...PLACEHOLDER_SOURCE,
    center: makePolyline([[48.7791, -123.7044]])[0],
    size: [15, 20],
    gameplayRole: 'downtown_cafestore'
  },
  {
    id: 'city_square',
    label: 'Downtown Farmers\' Market / City Square',
    type: 'plaza',
    ...PLACEHOLDER_SOURCE,
    center: makePolyline([[48.7775, -123.6998]])[0],
    size: [40, 40],
    gameplayRole: 'victory_market_core'
  }
];

// 5. Approved Park Polygons
export const APPROVED_PARK_POLYGONS = [
  {
    id: 'charles_hoey_park',
    label: 'Charles Hoey Park',
    ...PLACEHOLDER_SOURCE,
    points: makePolyline([
      [48.7780, -123.7065],
      [48.7780, -123.7060],
      [48.7775, -123.7060],
      [48.7775, -123.7065]
    ]),
    gameplayRole: 'leisure_spawner'
  }
];

// 6. Approved Water Polygons
export const APPROVED_WATER_POLYGONS = [
  {
    id: 'cowichan_river_segment',
    label: 'Cowichan River South Boundary',
    ...PLACEHOLDER_SOURCE,
    points: makePolyline([
      [48.7695, -123.7220],
      [48.7695, -123.6880],
      [48.7690, -123.6880],
      [48.7690, -123.7220]
    ]),
    gameplayRole: 'hazard_barrier'
  }
];

// 7. Preview Render Group Config
export const APPROVED_PREVIEW_RENDER_GROUPS = {
  bounds: { enabled: true, color: '#f43f5e', opacity: 0.15 },
  roads: { enabled: true, color: '#4b5563', opacity: 0.6 },
  routes: { enabled: true, opacity: 0.9 },
  landmarks: { enabled: true, color: '#eab308', opacity: 0.4 },
  parks: { enabled: true, color: '#22c55e', opacity: 0.3 },
  water: { enabled: true, color: '#3b82f6', opacity: 0.3 }
};

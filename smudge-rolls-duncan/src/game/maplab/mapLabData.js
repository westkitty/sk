import { convertToLocalMeters } from '../world/geoAnchors.js';

const RAW_OSM_SOURCE = 'src/game/maplab/source/approved-map-overpass.json';

function point(lat, lon) {
  const local = convertToLocalMeters(lat, lon);
  return [local.x, local.z];
}

function metadata(sourceStatus, needsVerification, sourceNote, gameplayRole) {
  return { sourceStatus, needsVerification, sourceNote, gameplayRole };
}

export function isMapLabEnabled(search = '') {
  return new URLSearchParams(search).get('mapLab') === '1';
}

export const MAPLAB_SOURCE_STATUS = {
  rawSourcePath: RAW_OSM_SOURCE,
  acquiredAt: '2026-05-29',
  acquisition: 'Overpass API JSON for bbox 48.769,-123.722,48.796,-123.688; selected roads, waterways, parks, and recreation features.',
  osmCoverage: 'Downtown roads, Cowichan River, Somenos Creek Trail, Station Street Park, and Charles Hoey Park were present. Stoneridge Road, Smudge house footprint, Duncan Garage, City Square, and several route joins remain placeholders.',
  placeholderPolicy: 'Any geometry not directly traceable to the raw Overpass response is marked sourceStatus placeholder and needsVerification true.'
};

export const MAPLAB_BOUNDS = {
  id: 'maplab_bounds',
  label: 'Approved Stoneridge-to-Downtown Planning Boundary',
  points: [
    point(48.7960, -123.7220),
    point(48.7960, -123.6880),
    point(48.7690, -123.6880),
    point(48.7690, -123.7220)
  ],
  ...metadata(
    'placeholder',
    true,
    'Approved planning bbox from prior in-repo scaffold, not an external cadastral source.',
    'map_lab_boundary'
  )
};

export const MAPLAB_ROUTES = [
  {
    id: 'blue_route_band',
    label: 'Blue Residential / Trail Route',
    color: 'blue',
    points: [
      point(48.7928, -123.7158),
      point(48.7928, -123.7130),
      point(48.7850, -123.7070),
      point(48.77806, -123.70694)
    ],
    ...metadata('placeholder', true, 'Composite route sketch; Stoneridge/Lakes segment was not found in acquired OSM extract.', 'early_route_readability')
  },
  {
    id: 'orange_route_band',
    label: 'Orange Civic / Athletic Route',
    color: 'orange',
    points: [
      point(48.77806, -123.70694),
      point(48.7834, -123.7026),
      point(48.783527, -123.702685)
    ],
    ...metadata('placeholder', true, 'Route intent follows approved design; exact pedestrian route needs GPX/OSM verification.', 'mid_route_readability')
  },
  {
    id: 'pink_route_band',
    label: 'Pink Downtown Density Route',
    color: 'pink',
    points: [
      point(48.77806, -123.70694),
      point(48.7775, -123.7070),
      point(48.7775, -123.6998)
    ],
    ...metadata('placeholder', true, 'Downtown route sketch laid over OSM-sourced streets, but route path itself is not GPX sourced.', 'downtown_route_readability')
  }
];

export const MAPLAB_ROADS = [
  {
    id: 'rd_stoneridge_placeholder',
    label: 'Stoneridge Road / 6030 approach',
    width: 8,
    points: [point(48.7928, -123.7158), point(48.7928, -123.7130)],
    ...metadata('placeholder', true, 'Stoneridge Road was not present in acquired Overpass bbox; retained as approved-design placeholder.', 'spawn_approach')
  },
  {
    id: 'rd_station_st_osm_30653733',
    label: 'Station Street',
    width: 10,
    points: [
      point(48.7775, -123.7070),
      point(48.7775, -123.7046),
      point(48.7775, -123.7022),
      point(48.7775, -123.6998)
    ],
    ...metadata('osm', false, `Overpass way 30653733 in ${RAW_OSM_SOURCE}; simplified for lab readability.`, 'downtown_grid')
  },
  {
    id: 'rd_craig_st_osm_30653731',
    label: 'Craig Street',
    width: 9,
    points: [point(48.7760, -123.7020), point(48.7790, -123.7020)],
    ...metadata('osm', false, `Overpass way 30653731 / 39241065 in ${RAW_OSM_SOURCE}; simplified centerline.`, 'downtown_grid')
  },
  {
    id: 'rd_kenneth_st_osm_30653734',
    label: 'Kenneth Street',
    width: 9,
    points: [point(48.7785, -123.6998), point(48.7785, -123.7050)],
    ...metadata('osm', false, `Overpass way 30653734 / 39241075 in ${RAW_OSM_SOURCE}; simplified centerline.`, 'downtown_grid')
  },
  {
    id: 'rd_canada_ave_osm_30327713',
    label: 'Canada Avenue',
    width: 11,
    points: [point(48.7794, -123.7095), point(48.7781, -123.7095), point(48.7750, -123.7069)],
    ...metadata('osm', false, `Overpass way 30327713 and related Canada Avenue ways in ${RAW_OSM_SOURCE}; simplified centerline.`, 'downtown_access')
  },
  {
    id: 'trail_somenos_creek_osm_33539728',
    label: 'Somenos Creek Trail / Cowichan Valley Trail planning line',
    width: 6,
    points: [point(48.7855, -123.7080), point(48.7833, -123.7054), point(48.7810, -123.7048)],
    ...metadata('osm', false, `Overpass ways 33539728/33539733/33539737 in ${RAW_OSM_SOURCE}; compressed planning trace.`, 'trail_readability')
  }
];

export const MAPLAB_WATER = [
  {
    id: 'cowichan_river_osm_52437931',
    label: 'Cowichan River / south water edge',
    points: [
      point(48.7695, -123.7220),
      point(48.7695, -123.6880),
      point(48.7690, -123.6880),
      point(48.7690, -123.7220)
    ],
    ...metadata('osm', false, `Overpass way 52437931 Cowichan River in ${RAW_OSM_SOURCE}; represented as simplified planning polygon.`, 'water_boundary')
  },
  {
    id: 'somenos_creek_osm_52228314',
    label: 'Somenos Creek / marsh water trace',
    points: [point(48.7860, -123.7110), point(48.7838, -123.7072), point(48.7810, -123.7047)],
    ...metadata('osm', false, `Overpass ways 52228314 and 156047569 Somenos Creek in ${RAW_OSM_SOURCE}; simplified trace.`, 'marsh_orientation')
  }
];

export const MAPLAB_PARKS = [
  {
    id: 'charles_hoey_park_osm_560382928',
    label: 'Charles Hoey Park',
    points: [point(48.7780, -123.7065), point(48.7780, -123.7060), point(48.7775, -123.7060), point(48.7775, -123.7065)],
    ...metadata('osm', false, `Overpass way 560382928 in ${RAW_OSM_SOURCE}; simplified footprint.`, 'downtown_landmark_buffer')
  },
  {
    id: 'somenos_fields_placeholder',
    label: 'Somenos / Evans Park / fields planning area',
    points: [point(48.7847, -123.7064), point(48.7847, -123.7022), point(48.7817, -123.7022), point(48.7817, -123.7064)],
    ...metadata('placeholder', true, 'Approved destination area; exact Evans Park/field boundaries need a dedicated source pass.', 'athletic_area')
  }
];

export const MAPLAB_LANDMARKS = [
  {
    id: 'stoneridge_house',
    label: "Smudge's House / 6030 Stoneridge Road",
    type: 'anchor',
    center: point(48.7928, -123.7158),
    size: [24, 18],
    ...metadata('placeholder', true, 'Approved start anchor; no parcel/building geometry found in acquired OSM extract.', 'spawn_anchor')
  },
  {
    id: 'community_centre',
    label: 'Cowichan Community Centre',
    type: 'anchor',
    center: point(48.783527, -123.702685),
    size: [60, 50],
    ...metadata('placeholder', true, 'Approved landmark coordinate from prior scaffold; building footprint not isolated from OSM in this pass.', 'civic_anchor')
  },
  {
    id: 'hockey_stick_puck',
    label: "World's Largest Hockey Stick / Puck Area",
    type: 'anchor',
    center: point(48.7834, -123.7026),
    size: [45, 8],
    ...metadata('placeholder', true, 'Approved icon coordinate; OSM extract only confirmed nearby field-hockey pitch tag, not the sculpture footprint.', 'iconic_anchor')
  },
  {
    id: 'train_station_museum',
    label: 'E&N Train Station / Cowichan Valley Museum',
    type: 'anchor',
    center: point(48.77806, -123.70694),
    size: [28, 18],
    ...metadata('placeholder', true, 'Approved coordinate; exact building footprint needs verification before being treated as sourced.', 'downtown_gateway')
  },
  {
    id: 'duncan_garage_block',
    label: 'Duncan Garage / downtown storefront block',
    type: 'anchor',
    center: point(48.7791, -123.7044),
    size: [32, 24],
    ...metadata('placeholder', true, 'Named business was not found in acquired OSM extract.', 'downtown_storefront_anchor')
  },
  {
    id: 'city_square_farmers_market',
    label: "City Square / Farmers' Market",
    type: 'anchor',
    center: point(48.7775, -123.6998),
    size: [44, 44],
    ...metadata('placeholder', true, 'Approved downtown origin; Farmers Market footprint was not found in acquired OSM extract.', 'market_anchor')
  },
  {
    id: 'charles_hoey_park_anchor',
    label: 'Charles Hoey Park',
    type: 'park',
    center: point(48.77775, -123.70625),
    size: [44, 34],
    ...metadata('osm', false, `Derived from Overpass way 560382928 in ${RAW_OSM_SOURCE}.`, 'park_anchor')
  }
];

export const MAPLAB_ZONES = [
  {
    id: 'zone_stoneridge',
    label: 'Stoneridge Residential Start',
    center: point(48.7928, -123.7158),
    size: [180, 160],
    ...metadata('placeholder', true, 'Planning zone from approved route brief.', 'spawn_zone')
  },
  {
    id: 'zone_somenos_civic',
    label: 'Somenos / Community Centre / Evans Fields',
    center: point(48.7836, -123.7040),
    size: [460, 420],
    ...metadata('placeholder', true, 'Planning zone from approved route brief; needs field-boundary verification.', 'mid_map_zone')
  },
  {
    id: 'zone_downtown',
    label: 'Downtown Duncan Grid',
    center: point(48.7775, -123.7042),
    size: [620, 420],
    ...metadata('osm', false, `Downtown street skeleton is supported by selected Overpass ways in ${RAW_OSM_SOURCE}.`, 'downtown_zone')
  }
];

const GEOMETRY_GROUPS = [
  MAPLAB_BOUNDS,
  ...MAPLAB_ROUTES,
  ...MAPLAB_ROADS,
  ...MAPLAB_WATER,
  ...MAPLAB_PARKS,
  ...MAPLAB_LANDMARKS,
  ...MAPLAB_ZONES
];

function collectCoordinates(value, path, invalidCoordinates) {
  if (Array.isArray(value)) {
    if (value.length > 0 && value.every((item) => typeof item === 'number')) {
      if ((value.length !== 2 && value.length !== 3) || value.some((item) => !Number.isFinite(item))) {
        invalidCoordinates.push(path);
      }
      return;
    }
    value.forEach((item, index) => collectCoordinates(item, `${path}[${index}]`, invalidCoordinates));
  }
}

export function validateMapLabData() {
  const missingMetadata = [];
  const placeholderMislabels = [];
  const invalidCoordinates = [];

  for (const item of GEOMETRY_GROUPS) {
    if (!item.sourceStatus || typeof item.needsVerification !== 'boolean' || !item.sourceNote || !item.gameplayRole) {
      missingMetadata.push(item.id);
    }
    if (item.sourceStatus === 'placeholder' && item.needsVerification !== true) {
      placeholderMislabels.push(item.id);
    }
    collectCoordinates(item.points, `${item.id}.points`, invalidCoordinates);
    collectCoordinates(item.center, `${item.id}.center`, invalidCoordinates);
    collectCoordinates(item.size, `${item.id}.size`, invalidCoordinates);
  }

  return { missingMetadata, placeholderMislabels, invalidCoordinates };
}

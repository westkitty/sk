import { convertToLocalMeters } from './geoAnchors.js';

// Authority Anchor Definitions using geographic conversions
export const APPROVED_ANCHORS = {
  city_square: {
    id: 'city_square',
    label: 'Downtown City Square Core',
    lat: 48.7775,
    lon: -123.6998,
    position: convertToLocalMeters(48.7775, -123.6998)
  },
  train_station: {
    id: 'train_station',
    label: 'E&N Duncan Train Station / Cowichan Valley Museum',
    lat: 48.77806,
    lon: -123.70694,
    position: convertToLocalMeters(48.77806, -123.70694)
  },
  duncan_garage: {
    id: 'duncan_garage',
    label: 'Duncan Garage Cafe and Bakery',
    lat: 48.7791,
    lon: -123.7044,
    position: convertToLocalMeters(48.7791, -123.7044)
  },
  community_centre: {
    id: 'community_centre',
    label: 'Cowichan Community Centre',
    lat: 48.783527,
    lon: -123.702685,
    position: convertToLocalMeters(48.783527, -123.702685)
  },
  giant_hockey_stick: {
    id: 'giant_hockey_stick',
    label: 'World\'s Largest Hockey Stick',
    lat: 48.7834,
    lon: -123.7026,
    position: convertToLocalMeters(48.7834, -123.7026)
  },
  stoneridge_duplex: {
    id: 'stoneridge_duplex',
    label: 'Smudge\'s Stoneridge Duplex Spawn',
    lat: 48.7928,
    lon: -123.7158,
    position: convertToLocalMeters(48.7928, -123.7158)
  }
};

// Approved progression route datasets mapping the Blue, Orange, and Pink loops
export const APPROVED_ROUTES = {
  blue_residential: {
    id: 'blue_residential',
    color: 'blue',
    label: 'Blue Residential / Nature Escape Trail',
    sourceStatus: 'placeholder',
    needsVerification: true,
    startAnchorId: 'stoneridge_duplex',
    endAnchorId: 'train_station',
    segments: [
      { id: 'stoneridge_to_lakes', start: [-1173.6, -1703.2], end: [-968.2, -1703.2], type: 'road' },
      { id: 'lakes_descent_north', start: [-968.2, -1703.2], end: [-528.1, -834.9], type: 'road' }
    ]
  },
  orange_athletic: {
    id: 'orange_athletic',
    color: 'orange',
    label: 'Orange Civic / Athletic Hub Loop',
    sourceStatus: 'placeholder',
    needsVerification: true,
    startAnchorId: 'train_station',
    endAnchorId: 'community_centre',
    segments: [
      { id: 'lakes_to_community', start: [-528.1, -834.9], end: [-211.6, -670.9], type: 'road' }
    ]
  },
  pink_downtown: {
    id: 'pink_downtown',
    color: 'pink',
    label: 'Pink High-Density Downtown Grid',
    sourceStatus: 'placeholder',
    needsVerification: true,
    startAnchorId: 'train_station',
    endAnchorId: 'city_square',
    segments: [
      { id: 'canada_to_station', start: [-528.1, 0.0], end: [0.0, 0.0], type: 'road' }
    ]
  }
};

// Target Geographic Spawner Zone bounds
export const APPROVED_ZONES = {
  zone_stoneridge: {
    id: 'zone_stoneridge',
    label: '6030 Stoneridge Road Residential Zone',
    center: [-1173.6, 0, -1703.2],
    size: [120, 120],
    role: 'spawn_prologue'
  },
  zone_cvt_trails: {
    id: 'zone_cvt_trails',
    label: 'Cowichan Valley Nature Trails',
    center: [-748.2, 0, -1269.1],
    size: [400, 400],
    role: 'onboarding_nature'
  },
  zone_sportsplex: {
    id: 'zone_sportsplex',
    label: 'Sportsplex and Community Centre Zone',
    center: [-211.6, 0, -670.9],
    size: [300, 300],
    role: 'mid_game_scale'
  },
  zone_downtown: {
    id: 'zone_downtown',
    label: 'Downtown Duncan Commercial Core',
    center: [0.0, 0, 0.0],
    size: [240, 240],
    role: 'late_game_clutter'
  }
};

export function getApprovedAnchor(id) {
  return APPROVED_ANCHORS[id] || null;
}

export function getApprovedRoute(id) {
  return APPROVED_ROUTES[id] || null;
}

export function getApprovedZone(id) {
  return APPROVED_ZONES[id] || null;
}

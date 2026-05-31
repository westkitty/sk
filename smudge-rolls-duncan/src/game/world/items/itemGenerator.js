import { ITEM_DEFINITIONS } from './itemCatalog.js';
import { LANDMARKS, MAP_SEED, WORLD_BOUNDS, ZONES, getTerrainHeight } from '../mapLayout.js';
import { FARMERS_MARKET_LAYOUT } from '../marketLayout.js';

export function createSeededRng(seed = MAP_SEED) {
  let value = seed >>> 0;
  return function rng() {
    value += 0x6D2B79F5;
    let t = value;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function generateCollectibles(seed = MAP_SEED) {
  const rng = createSeededRng(seed);
  const items = [];
  const add = (type, partial = {}) => {
    const def = ITEM_DEFINITIONS[type];
    const index = items.length;
    const scale = partial.scale ?? randomScaleForType(type, rng);
    items.push({
      id: partial.id ?? `${type}_${index}`,
      type,
      name: partial.name ?? def.name,
      tier: def.tier,
      radius: partial.radius ?? def.radius,
      volumeContribution: partial.volumeContribution ?? def.volume,
      meshKey: partial.meshKey ?? def.meshKey,
      color: partial.color ?? varyColor(def.color, rng, 0.08),
      position: partial.position ?? [0, 0, 0],
      rotation: partial.rotation ?? [0, randomBetween(rng, 0, Math.PI * 2), 0],
      scale,
      collected: false,
      collectRatio: partial.collectRatio ?? def.collectRatio,
      iconic: partial.iconic ?? def.iconic ?? false
    });
  };

  scatter(items, add, rng, ZONES.stoneridge, [
    ['garry_oak_leaf', 84], ['coffee_cup', 34], ['driveway_gravel', 82], ['toy_block', 34],
    ['pinecone', 42], ['takeout_container', 22], ['tiny_road_cone', 18], ['garden_pot', 18]
  ], 0.04);

  scatter(items, add, rng, ZONES.transition, [
    ['garry_oak_leaf', 54], ['coffee_cup', 24], ['pinecone', 34], ['takeout_container', 24],
    ['bicycle', 16], ['road_sign', 18], ['trash_bin', 18], ['street_lamp', 12], ['bench', 14]
  ], 0.05);

  scatter(items, add, rng, ZONES.downtown, [
    ['coffee_cup', 38], ['takeout_container', 36], ['tiny_road_cone', 22], ['bicycle', 24],
    ['market_tent', 16], ['small_totem', 34], ['street_lamp', 22], ['bench', 22], ['trash_bin', 24],
    ['patio_chair', 26], ['road_sign', 22], ['parked_car', 20], ['store_sign', 18], ['small_building', 8]
  ], 0.08);

  scatter(items, add, rng, ZONES.communityCentre, [
    ['coffee_cup', 24], ['driveway_gravel', 34], ['tiny_road_cone', 24], ['parked_car', 32],
    ['trash_bin', 12], ['street_lamp', 10], ['bench', 12], ['townhouse_chunk', 8], ['small_building', 8]
  ], 0.08);

  scatter(items, add, rng, ZONES.station, [
    ['garry_oak_leaf', 28], ['coffee_cup', 18], ['small_totem', 14], ['bench', 10],
    ['road_sign', 10], ['station_roof_section', 8], ['store_sign', 8]
  ], 0.06);

  scatter(items, add, rng, ZONES.somenosFields, [
    ['garry_oak_leaf', 40], ['school_desk', 14], ['lockers', 8], ['bicycle', 8],
    ['soccer_goal', 6], ['baseball_backstop', 2], ['school_bus', 4]
  ], 0.06);

  scatter(items, add, rng, ZONES.sportsplex, [
    ['coffee_cup', 18], ['hurdle', 22], ['lawnmower', 4], ['high_jump_pad', 4],
    ['parked_car', 6]
  ], 0.06);

  scatter(items, add, rng, ZONES.mcAdamPark, [
    ['river_tube', 16], ['driveway_gravel', 36], ['driftwood', 14],
    ['picnic_table', 12], ['bench', 12]
  ], 0.06);

  scatter(items, add, rng, ZONES.railwayPark, [
    ['coffee_cup', 14], ['baggage_cart', 6], ['caboose', 1], ['railway_car', 2]
  ], 0.06);

  // Add specific small items inside Smudge's starting house interior
  const houseOrigin = [-98.5, 0, 60];
  const interiorItems = [
    // On the yellow shag rug
    { type: 'toy_block', pos: [-5.2, 0.26, -2.8] },
    { type: 'toy_block', pos: [-4.6, 0.26, -1.2] },
    { type: 'coffee_cup', pos: [-3.8, 0.26, -2.2] },
    { type: 'toy_block', pos: [-5.8, 0.26, -1.8] },
    
    // In the living room floor area
    { type: 'toy_block', pos: [-2.0, 0.26, 1.0] },
    { type: 'toy_block', pos: [-1.2, 0.26, 2.8] },
    { type: 'toy_block', pos: [-3.0, 0.26, 3.5] },
    { type: 'takeout_container', pos: [-1.5, 0.26, -3.2] },

    // In the kitchen tile area
    { type: 'coffee_cup', pos: [4.5, 0.26, 1.5] },
    { type: 'coffee_cup', pos: [5.2, 0.26, -1.2] },
    { type: 'takeout_container', pos: [6.0, 0.26, 0.5] },

    // On the kitchen curved granite breakfast bar
    { type: 'coffee_cup', pos: [3.0, 1.3, 0.0] },
    { type: 'coffee_cup', pos: [3.0, 1.3, 2.0] },

    // On the back wood deck
    { type: 'pinecone', pos: [-2.0, 0.86, 11.0] },
    { type: 'garry_oak_leaf', pos: [2.0, 0.86, 12.0] }
  ];

  interiorItems.forEach((it, index) => {
    add(it.type, {
      id: `house_interior_${index}`,
      position: [houseOrigin[0] + it.pos[0], it.pos[1], houseOrigin[2] + it.pos[2]],
      rotation: [0, randomBetween(rng, 0, Math.PI * 2), 0]
    });
  });

  // Add Somenos Marsh underwater/sunken collectibles (physically positioned at depth on mud floor)
  const marshCenterX = 122;
  const marshCenterZ = -128;
  const marshItems = [
    { type: 'coffee_cup', pos: [-12, 4], name: 'Lost Coffee Cup' },
    { type: 'toy_block', pos: [5, 12], name: 'Sunken Toy Block' },
    { type: 'coffee_cup', pos: [-2, -12], name: 'Muddy Cup' },
    { type: 'garden_pot', pos: [14, -6], name: 'Sunken Garden Pot' },
    { type: 'driveway_gravel', pos: [-6, 18], name: 'Smooth River Pebble' },
    { type: 'pinecone', pos: [10, -18], name: 'Waterlogged Pinecone' },
    { type: 'tiny_road_cone', pos: [-15, -10], name: 'Silt-Covered Cone' },
    { type: 'garry_oak_leaf', pos: [8, 8], name: 'Decaying Oak Leaf' },
    { type: 'coffee_cup', pos: [0, 0], name: 'Lost Coffee Mug' },
    { type: 'toy_block', pos: [-8, -4], name: 'Submerged Block' }
  ];

  marshItems.forEach((it, index) => {
    const x = marshCenterX + it.pos[0];
    const z = marshCenterZ + it.pos[1];
    const y = getTerrainHeight(x, z) + 0.12; // Snaps perfectly onto muddy bottom (Y: -1.38)
    add(it.type, {
      id: `marsh_sunken_${index}`,
      name: it.name,
      position: [x, y, z],
      rotation: [0, randomBetween(rng, 0, Math.PI * 2), 0]
    });
  });

  addStoneridgeTownhouseChunks(add, rng);
  addFarmersMarketPickups(add, rng);
  addDowntownStoreSigns(add, rng);
  addLandmarkCollectibles(add);
  addDowntownSidewalkProps(add, rng);

  return items;
}

function scatter(items, add, rng, zone, distribution, groundLift = 0.05) {
  const [cx, , cz] = zone.center;
  const [sx, sz] = zone.size;
  for (const [type, count] of distribution) {
    const def = ITEM_DEFINITIONS[type];
    for (let i = 0; i < count; i += 1) {
      const x = randomBetween(rng, cx - sx / 2, cx + sx / 2);
      const z = randomBetween(rng, cz - sz / 2, cz + sz / 2);
      const clampedX = clamp(x, WORLD_BOUNDS.minX, WORLD_BOUNDS.maxX);
      const clampedZ = clamp(z, WORLD_BOUNDS.minZ, WORLD_BOUNDS.maxZ);
      const y = getTerrainHeight(clampedX, clampedZ) + groundLift + def.radius * 0.25;
      add(type, {
        position: [clampedX, y, clampedZ],
        rotation: [randomBetween(rng, -0.06, 0.06), randomBetween(rng, 0, Math.PI * 2), randomBetween(rng, -0.06, 0.06)]
      });
    }
  }
}

function addStoneridgeTownhouseChunks(add, rng) {
  for (let i = 0; i < 16; i += 1) {
    const x = -135 + (i % 8) * 8.2 + randomBetween(rng, -1.5, 1.5);
    const z = 72 + Math.floor(i / 8) * -34 + randomBetween(rng, -2, 2);
    const y = getTerrainHeight(x, z) + 0.62;
    add('townhouse_chunk', {
      position: [x, y, z],
      rotation: [0, i % 2 === 0 ? 0 : Math.PI, 0],
      scale: [1.0 + rng() * 0.35, 0.85 + rng() * 0.3, 0.9 + rng() * 0.25]
    });
  }
}

function addDowntownStoreSigns(add, rng) {
  const names = ['Totem Tour Sign', 'Coffee Sign', 'Market Sign', 'Museum Sign', 'Bakery Sign', 'Station Street Sign'];
  for (let i = 0; i < names.length; i += 1) {
    add('store_sign', {
      name: names[i],
      position: [-10 + i * 10.5, 2.6 + (i % 2) * 0.4, -93.5 + randomBetween(rng, -1.2, 1.2)],
      rotation: [0, 0, 0],
      scale: [1.1 + rng() * 0.4, 0.8 + rng() * 0.2, 1]
    });
  }
}

function addFarmersMarketPickups(add, rng) {
  FARMERS_MARKET_LAYOUT.tableRows.forEach((row) => {
    for (let i = 0; i < row.count; i += 1) {
      const x = row.start[0] + row.step[0] * i;
      const z = row.start[2] + row.step[2] * i;
      const type = row.type === 'bakery' ? 'market_muffin' : row.type === 'flowers' ? 'flower_bucket' : 'produce_crate';
      add(type, {
        id: `market_table_${row.id}_${i}`,
        position: [x + randomBetween(rng, -0.45, 0.45), 0.22, z + randomBetween(rng, -0.45, 0.45)],
        rotation: [0, randomBetween(rng, 0, Math.PI * 2), 0],
        scale: [0.85 + rng() * 0.28, 0.85 + rng() * 0.22, 0.85 + rng() * 0.28]
      });
      if (i % 2 === 0) {
        add(type, {
          id: `market_lane_${row.id}_${i}`,
          position: [x + randomBetween(rng, -0.65, 0.65), 0.18, z + (row.type === 'flowers' ? 1.35 : -1.35)],
          rotation: [0, randomBetween(rng, 0, Math.PI * 2), 0],
          scale: [0.75 + rng() * 0.2, 0.75 + rng() * 0.2, 0.75 + rng() * 0.2]
        });
      }
    }
  });

  FARMERS_MARKET_LAYOUT.rewardAlcoves.forEach((alcove, index) => {
    for (let i = 0; i < 4; i += 1) {
      add(alcove.rewardType, {
        id: `market_reward_${alcove.id}_${i}`,
        position: [alcove.center[0] + randomBetween(rng, -0.95, 0.95), 0.2, alcove.center[2] + randomBetween(rng, -0.85, 0.85)],
        rotation: [0, randomBetween(rng, 0, Math.PI * 2), 0],
        scale: [0.9 + rng() * 0.2, 0.9 + rng() * 0.16, 0.9 + rng() * 0.2],
        name: index === 0 ? 'reward produce crate' : index === 1 ? 'reward flower bucket' : 'reward market muffin'
      });
    }
  });
}

function addLandmarkCollectibles(add) {
  add('landmark_hockey_stick', {
    id: 'landmark_hockey_stick',
    position: LANDMARKS.hockeyStick.position,
    rotation: LANDMARKS.hockeyStick.rotation,
    scale: [1, 1, 1],
    color: '#c89b5a',
    iconic: true
  });
  add('landmark_hockey_puck', {
    id: 'landmark_hockey_puck',
    position: LANDMARKS.hockeyPuck.position,
    rotation: LANDMARKS.hockeyPuck.rotation,
    scale: [1, 1, 1],
    color: '#111111',
    iconic: true
  });
  add('landmark_duncan_garage_sign', {
    id: 'landmark_duncan_garage_sign',
    position: LANDMARKS.garageSign.position,
    rotation: LANDMARKS.garageSign.rotation,
    scale: [1, 1, 1],
    color: '#a52422',
    iconic: true
  });
}

function randomScaleForType(type, rng) {
  const base = 0.78 + rng() * 0.48;
  if (type === 'garry_oak_leaf') return [base, 0.18 + rng() * 0.1, base * randomBetween(rng, 0.72, 1.2)];
  if (type === 'driveway_gravel') return [base * 0.55, base * 0.45, base * 0.6];
  if (type === 'coffee_cup') return [0.72 + rng() * 0.18, 0.8 + rng() * 0.32, 0.72 + rng() * 0.18];
  if (type === 'parked_car') return [0.9 + rng() * 0.28, 0.9 + rng() * 0.14, 0.88 + rng() * 0.24];
  if (type === 'street_lamp') return [0.8 + rng() * 0.16, 0.9 + rng() * 0.3, 0.8 + rng() * 0.16];
  if (type === 'small_totem') return [0.85 + rng() * 0.2, 1.05 + rng() * 0.55, 0.85 + rng() * 0.2];
  if (type === 'market_tent') return [0.9 + rng() * 0.25, 0.9 + rng() * 0.16, 0.9 + rng() * 0.25];
  if (type === 'small_building') return [0.82 + rng() * 0.35, 0.75 + rng() * 0.45, 0.8 + rng() * 0.28];
  return [base, base, base];
}

function varyColor(hex, rng, amount) {
  const color = hexToRgb(hex);
  const variance = () => Math.round((rng() * 2 - 1) * amount * 255);
  return rgbToHex(clamp(color.r + variance(), 0, 255), clamp(color.g + variance(), 0, 255), clamp(color.b + variance(), 0, 255));
}

function hexToRgb(hex) {
  const normalized = hex.replace('#', '');
  return {
    r: parseInt(normalized.slice(0, 2), 16),
    g: parseInt(normalized.slice(2, 4), 16),
    b: parseInt(normalized.slice(4, 6), 16)
  };
}

function rgbToHex(r, g, b) {
  return `#${[r, g, b].map((value) => value.toString(16).padStart(2, '0')).join('')}`;
}

function randomBetween(rng, min, max) {
  return min + (max - min) * rng();
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function addDowntownSidewalkProps(add, rng) {
  const props = [
    // Benches flanking Station Street, outside permanent storefront colliders.
    { type: 'bench', position: [-29, 0.38, -57.4], rotation: [0, 0, 0] },
    { type: 'bench', position: [-19, 0.38, -57.4], rotation: [0, 0, 0] },
    { type: 'bench', position: [39, 0.38, -57.4], rotation: [0, 0, 0] },
    { type: 'bench', position: [50, 0.38, -57.4], rotation: [0, 0, 0] },

    // Benches on the opposite sidewalk edge, still clear of storefront blocks.
    { type: 'bench', position: [-29, 0.38, -50.6], rotation: [0, Math.PI, 0] },
    { type: 'bench', position: [39, 0.38, -50.6], rotation: [0, Math.PI, 0] },

    // Trash Bins near benches
    { type: 'trash_bin', position: [-36, 0.22, -57.4], rotation: [0, 0, 0] },
    { type: 'trash_bin', position: [-9, 0.22, -57.4], rotation: [0, 0, 0] },
    { type: 'trash_bin', position: [30, 0.22, -57.4], rotation: [0, 0, 0] },
    { type: 'trash_bin', position: [60, 0.22, -57.4], rotation: [0, 0, 0] },
    { type: 'trash_bin', position: [-36, 0.22, -50.6], rotation: [0, 0, 0] },
    { type: 'trash_bin', position: [30, 0.22, -50.6], rotation: [0, 0, 0] },

    // Bicycles parked
    { type: 'bicycle', position: [-22, 0.28, -57.4], rotation: [0, Math.PI / 2 + 0.1, 0] },
    { type: 'bicycle', position: [43, 0.28, -57.4], rotation: [0, Math.PI / 2 - 0.2, 0] },
    { type: 'bicycle', position: [-22, 0.28, -50.6], rotation: [0, -Math.PI / 2, 0] },
    { type: 'bicycle', position: [43, 0.28, -50.6], rotation: [0, -Math.PI / 2 + 0.1, 0] },

    // Coffee cups on benches and near trash bins
    { type: 'coffee_cup', position: [-29, 0.54, -57.4], rotation: [0, 0.5, 0] },
    { type: 'coffee_cup', position: [39, 0.54, -57.4], rotation: [0, -0.8, 0] },
    { type: 'coffee_cup', position: [-35.7, 0.05, -57.4], rotation: [0, 1.2, 0] },
    { type: 'coffee_cup', position: [30.3, 0.05, -57.4], rotation: [0, -0.3, 0] },

    // Takeout containers near trash bins
    { type: 'takeout_container', position: [-9.3, 0.05, -57.4], rotation: [0, 0.2, 0] },
    { type: 'takeout_container', position: [60.3, 0.05, -57.4], rotation: [0, -1.1, 0] },

    // Sidewalk props on Canada Avenue edge, outside the east storefront collider.
    { type: 'coffee_cup', position: [-19.2, 0.05, -73.0], rotation: [0, 0, 0] },
    { type: 'takeout_container', position: [-19.2, 0.05, -84.0], rotation: [0, 0.8, 0] },
    { type: 'coffee_cup', position: [-19.2, 0.05, -95.0], rotation: [0, -0.5, 0] },

    // Traffic Cones at street corners/crosswalks
    { type: 'tiny_road_cone', position: [-20, 0.07, -54.0], rotation: [0, 0, 0] },
    { type: 'tiny_road_cone', position: [-6, 0.07, -54.0], rotation: [0, 0.4, 0] }
  ];

  props.forEach((p, index) => {
    add(p.type, {
      id: `downtown_sidewalk_prop_${index}`,
      position: p.position,
      rotation: p.rotation,
      scale: [1, 1, 1]
    });
  });
}

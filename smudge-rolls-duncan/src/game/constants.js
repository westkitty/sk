export const GAME_TITLE = 'Smudge Rolls Duncan';

export const WORLD_SCALE_NOTE = 'One Three.js unit is treated as one meter, with selected roads compressed for gameplay.';

export const PHYSICS = {
  START_RADIUS: 0.28,
  START_VOLUME: (4 / 3) * Math.PI * Math.pow(0.28, 3),
  MAX_SPEED_BASE: 5.8,
  MAX_SPEED_RADIUS_FACTOR: 0.16,
  ACCELERATION: 10.2,
  FRICTION: 4.4,
  TURN_SMOOTHING: 12,
  ROLL_EPSILON: 0.0001,
  COLLECTION_RATIO: 0.82,
  COLLISION_PADDING: 0.08,
  GROWTH_MULTIPLIER: 2.85,
  MAX_DELTA: 0.04
};

export const PLAYER = {
  SMUDGE_HEIGHT_M: 0.254,
  START_POSITION: [-103, 0.95, 65.5],
  START_HEADING: [0, 0, -1]
};

export const TIERS = [
  { id: 'seed', label: 'Paw-Sized Menace', minDiameter: 0, color: '#d9c8b1' },
  { id: 'driveway', label: 'Driveway Goblin', minDiameter: 0.85, color: '#b4c988' },
  { id: 'street', label: 'Street Sweeper', minDiameter: 1.8, color: '#9dc2c7' },
  { id: 'downtown', label: 'Downtown Disaster', minDiameter: 4.2, color: '#d6a35c' },
  { id: 'landmark', label: 'Landmark Larcenist', minDiameter: 8.4, color: '#b85d57' }
];

export const WIN_CONDITION = {
  targetDiameter: 9.2,
  targetItems: 260,
  iconicItemIds: ['landmark_hockey_stick', 'landmark_hockey_puck', 'landmark_duncan_garage_sign']
};

export const COLORS = {
  grass: '#5c8845',
  dryGrass: '#c7a452',
  asphalt: '#2e2e33',
  sidewalk: '#c7c3bc',
  ballast: '#777b81',
  cream: '#e7ddca',
  smudgePoint: '#7c8790',
  smudgePointDark: '#59646c',
  smudgeEye: '#8fc8ff',
  hockeyWood: '#c89b5a',
  puckBlack: '#111111',
  arenaWall: '#d4d7dd',
  stationWall: '#e3d7c6',
  stationRoof: '#3b3b3f',
  garageYellow: '#f4d34a',
  garageRed: '#a52422',
  cedar: '#b57a4a',
  cedarWeathered: '#8a7a66',
  totemBlack: '#141414',
  totemRed: '#b1332f',
  totemTurquoise: '#1d7463',
  fir: '#234b30',
  oak: '#4d7b41',
  arbutusBark: '#b85b30',
  oakBark: '#6b5a4a'
};

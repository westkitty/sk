export const GEOGRAPHIC_ORIGIN = {
  lat: 48.7775,
  lon: -123.6998
};

// Earth conversions in meters per degree at 48.7775 degrees latitude
export const LON_FACTOR = 73351;
export const LAT_FACTOR = 111319;

/**
 * Converts real-world latitude and longitude coordinates into Three.js Cartesian meter coordinates.
 * @param {number} lat - Real latitude coordinate.
 * @param {number} lon - Real longitude coordinate.
 * @returns {{x: number, z: number}} Local meter coordinate offsets relative to City Square origin.
 */
export function convertToLocalMeters(lat, lon) {
  const x = LON_FACTOR * (lon - GEOGRAPHIC_ORIGIN.lon);
  const z = -LAT_FACTOR * (lat - GEOGRAPHIC_ORIGIN.lat);
  return { x, z };
}

/**
 * Converts Three.js Cartesian meter coordinates back into real-world latitude and longitude coordinates.
 * @param {number} x - Cartesian X coordinate.
 * @param {number} z - Cartesian Z coordinate.
 * @returns {{lat: number, lon: number}} Geographic latitude and longitude.
 */
export function convertToGeographic(x, z) {
  const lon = x / LON_FACTOR + GEOGRAPHIC_ORIGIN.lon;
  const lat = -z / LAT_FACTOR + GEOGRAPHIC_ORIGIN.lat;
  return { lat, lon };
}
